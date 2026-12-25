import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";
import { parseOverrides, resolveLane, visibleEntries } from "./lane.ts";
import { layoutSections, mappedSection, resolveSection, sectionOf } from "./sections.ts";

const sample = [
  { id: "a", nombre: "Avisos", lane: "existente" as const, resumen: "uno", requiere: [], donde: "x", uso: "y" },
  { id: "b", nombre: "Calendario", lane: "desarrollo" as const, resumen: "dos", requiere: [], donde: "x", uso: "y" },
];

test("resolveLane keeps the dictionary lane unless the override is a real lane", () => {
  assert.equal(resolveLane("desarrollo", "existente"), "existente");
  assert.equal(resolveLane("existente", "no"), "existente");
  assert.equal(resolveLane("desarrollo", undefined), "desarrollo");
});

test("parseOverrides drops bad values and rejects a broken store", () => {
  assert.deepEqual(parseOverrides(null), { ok: true, map: {} });
  assert.deepEqual(parseOverrides('{"a":"existente","b":1}'), { ok: true, map: { a: "existente" } });
  assert.equal(parseOverrides("{").ok, false);
  assert.equal(parseOverrides("[]").ok, false);
  assert.equal(parseOverrides("null").ok, false);
});

test("visibleEntries uses the resolved lane and the query", () => {
  const promoted = visibleEntries(sample, { b: "existente" }, "existente", "calen");
  assert.deepEqual(promoted.map((row) => row.id), ["b"]);
  assert.equal(visibleEntries(sample, {}, "desarrollo", "avisos").length, 0);
});

test("every dictionary id is a preview key", () => {
  const dictionary = readFileSync(new URL("./dictionary.ts", import.meta.url), "utf8");
  const previews = readFileSync(new URL("./previews.tsx", import.meta.url), "utf8");
  const block = previews.slice(previews.indexOf("export const PREVIEWS"));
  const ids = [...dictionary.matchAll(/^\s+id: "([^"]+)"/gm)].map((match) => match[1]);
  assert.equal(ids.length, 54);
  for (const id of ids) {
    const key = id.includes("-") ? `"${id}":` : `${id}:`;
    assert.ok(block.includes(key), id);
  }
});

test("reference batches add 500 desarrollo fichas", () => {
  const kinds = new Set(["aviso", "lista", "tabla", "pasos", "ficha", "formulario", "chips", "nota", "horario", "estado"]);
  const ids = [];
  for (const name of ["a", "b", "c", "d", "e"]) {
    const source = readFileSync(new URL(`./extra/${name}.ts`, import.meta.url), "utf8");
    const found = [...source.matchAll(/id: "(ref-[a-e]-\d{3})"/g)].map((match) => match[1]);
    const kindHits = [...source.matchAll(/kind: "([^"]+)"/g)].map((match) => match[1]);
    assert.equal(found.length, 100, name);
    assert.equal(kindHits.length, 100, name);
    for (const kind of kindHits) assert.ok(kinds.has(kind), kind);
    assert.equal(source.includes("muestra"), true);
    ids.push(...found);
  }
  assert.equal(ids.length, 500);
  assert.equal(new Set(ids).size, 500);
  const dictionary = readFileSync(new URL("./dictionary.ts", import.meta.url), "utf8");
  const dictIds = new Set([...dictionary.matchAll(/^\s+id: "([^"]+)"/gm)].map((match) => match[1]));
  for (const id of ids) assert.equal(dictIds.has(id), false, id);
  const home = readFileSync(new URL("../routes/home.tsx", import.meta.url), "utf8");
  assert.equal(home.includes("EXTRA_ENTRIES"), true);
  assert.equal(home.includes("<Extra "), true);
});

test("the 500 referencias do not share a specimen", () => {
  const specs = ["a", "b", "c", "d", "e"].flatMap((name) => {
    const source = readFileSync(new URL(`./extra/${name}.ts`, import.meta.url), "utf8");
    const js = ts.transpileModule(source, {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    }).outputText.replace("export const BATCH", "const BATCH");
    return new Function(`${js}\nreturn BATCH;`)();
  });
  assert.equal(specs.length, 500);
  const labels = specs.map((spec) => spec.campos.join("|"));
  const bodies = specs.map((spec) => `${spec.campos.join("|")}::${spec.valores.join("|")}`);
  assert.equal(new Set(labels).size, 500);
  assert.equal(new Set(bodies).size, 500);
  assert.equal(new Set(specs.map((spec) => spec.resumen)).size, 500);
  assert.equal(new Set(specs.map((spec) => spec.requiere.join("|"))).size, 500);
  for (const spec of specs) {
    assert.equal(spec.valores.length, spec.campos.length, spec.id);
    assert.ok(spec.campos.length >= 3 && spec.campos.length <= 5, spec.id);
    assert.equal(spec.resumen.toLowerCase().includes("muestra"), true, spec.id);
  }
  const view = readFileSync(new URL("./extra/view.tsx", import.meta.url), "utf8");
  assert.equal(view.includes("spec.valores"), true);
  assert.equal(view.includes("Valor de muestra"), false);
});

test("every component lands in one section", () => {
  const dictionary = readFileSync(new URL("./dictionary.ts", import.meta.url), "utf8");
  const ids = [...dictionary.matchAll(/^\s+id: "([^"]+)"/gm)].map((match) => match[1]);
  assert.equal(ids.length, 54);
  for (const id of ids) assert.ok(mappedSection(id), id);
  assert.equal(sectionOf("encabezado"), "sitio");
  assert.equal(sectionOf("pasos-tramite"), "tramites");
  assert.equal(sectionOf("horario"), "aula");
  assert.equal(sectionOf("preguntas"), "comunicacion");
  assert.equal(sectionOf("biblioteca"), "acervo");
  assert.equal(sectionOf("filtro"), "interfaz");
  assert.equal(sectionOf("ref-a-001"), "tramites");
  assert.equal(sectionOf("ref-b-050"), "aula");
  assert.equal(sectionOf("ref-c-100"), "tutoria");
  assert.equal(sectionOf("ref-d-010"), "comunicacion");
  assert.equal(sectionOf("ref-e-100"), "acervo");
  for (const name of ["a", "b", "c", "d", "e"]) {
    const source = readFileSync(new URL(`./extra/${name}.ts`, import.meta.url), "utf8");
    const found = [...source.matchAll(/id: "(ref-[a-e]-\d{3})"/g)].map((match) => match[1]);
    for (const id of found) assert.ok(mappedSection(id), id);
  }
  const layout = layoutSections(
    [{ id: "encabezado" }, { id: "ref-a-001" }, { id: "ref-a-002" }],
    (id) => (id === "ref-a-001" ? "Avisos" : id === "ref-a-002" ? "Listas" : undefined),
  );
  assert.deepEqual(layout.map((block) => block.id), ["sitio", "tramites"]);
  assert.deepEqual(layout[1].groups.map((group) => group.label), ["Avisos", "Listas"]);
  const rows = [{ id: "encabezado" }, { id: "ref-a-001" }, { id: "ref-b-001" }];
  assert.equal(resolveSection(null, rows, null), "sitio");
  assert.equal(resolveSection("tramites", rows, null), "tramites");
  assert.equal(resolveSection("tutoria", rows, null), "sitio");
  assert.equal(resolveSection(null, rows, "ref-a-001"), "tramites");
  assert.equal(resolveSection("aula", rows, "ref-a-001"), "aula");
});
