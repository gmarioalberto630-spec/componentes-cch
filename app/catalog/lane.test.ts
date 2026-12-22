import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { parseOverrides, resolveLane, visibleEntries } from "./lane.ts";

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
  assert.equal(ids.length, 46);
  for (const id of ids) {
    const key = id.includes("-") ? `"${id}":` : `${id}:`;
    assert.ok(block.includes(key), id);
  }
});
