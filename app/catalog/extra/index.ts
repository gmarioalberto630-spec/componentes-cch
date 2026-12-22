import type { CatalogEntry } from "../lane";
import { BATCH as BATCH_A } from "./a";
import { BATCH as BATCH_B } from "./b";
import { BATCH as BATCH_C } from "./c";
import { BATCH as BATCH_D } from "./d";
import { BATCH as BATCH_E } from "./e";
import { EXTRA_KINDS, type ExtraSpec } from "./types";

const KINDS = new Set<string>(EXTRA_KINDS);

const PACKED: { file: string; batch: ExtraSpec[] }[] = [
  { file: "a", batch: BATCH_A },
  { file: "b", batch: BATCH_B },
  { file: "c", batch: BATCH_C },
  { file: "d", batch: BATCH_D },
  { file: "e", batch: BATCH_E },
];

export const SPECS: ExtraSpec[] = PACKED.flatMap((pack) => pack.batch);

export const SPEC_BY_ID: ReadonlyMap<string, ExtraSpec> = new Map(SPECS.map((spec) => [spec.id, spec]));

export const EXTRA_ENTRIES: CatalogEntry[] = PACKED.flatMap((pack) =>
  pack.batch.map((spec) => ({
    id: spec.id,
    nombre: spec.nombre,
    lane: "desarrollo" as const,
    resumen: spec.resumen,
    requiere: spec.requiere,
    donde: `componentes-cch/app/catalog/extra/${pack.file}.ts`,
    uso: `import { Extra } from "~/catalog/extra/view";\n\n<Extra id="${spec.id}" />`,
  })),
);

const BANNED = [
  "Segundo punto de muestra",
  "Tercer punto de muestra",
  "Valor de muestra",
  "Alcance local",
  "Sin fecha oficial",
  "Detalle de muestra",
  "Observación de muestra",
  "Dato principal",
  "Dato de apoyo",
  "Opción 1",
  "Opción 2",
  "Opción 3",
  "Aclaración de muestra",
  "Primer bloque",
  "Segundo bloque",
  "Tercer bloque",
  "Horario de muestra",
  "Referencia de ",
  "Marca visible de muestra",
  "Aviso: ",
  "Punto: ",
];

function assertLote() {
  if (SPECS.length !== 500 || SPEC_BY_ID.size !== 500) {
    throw new Error("El lote de referencias debe tener 500 fichas con id único.");
  }
  const bodies = new Set<string>();
  const labels = new Set<string>();
  const summaries = new Set<string>();
  const needs = new Set<string>();
  for (const spec of SPECS) {
    if (!/^ref-[a-e]-\d{3}$/.test(spec.id)) throw new Error(`Id fuera de lote: ${spec.id}`);
    if (!KINDS.has(spec.kind) || spec.requiere.length < 2) throw new Error(`Ficha incompleta: ${spec.id}`);
    if (spec.campos.length < 3 || spec.campos.length > 5 || spec.valores.length !== spec.campos.length) {
      throw new Error(`Campos fuera de rango: ${spec.id}`);
    }
    if (spec.campos.some((item) => !item.trim()) || spec.valores.some((item) => !item.trim())) {
      throw new Error(`Campo vacío: ${spec.id}`);
    }
    if (spec.campos.every((campo, index) => campo === spec.valores[index])) {
      throw new Error(`Sin datos de muestra: ${spec.id}`);
    }
    if (!spec.resumen.toLowerCase().includes("muestra")) throw new Error(`Sin marca de muestra: ${spec.id}`);
    const thin = spec.resumen
      .replace(spec.nombre, "")
      .replace(/los datos son de muestra\.?/gi, "")
      .replace(/muestra/gi, "")
      .replace(/[.\s]/g, "");
    if (thin.length < 24) throw new Error(`Resumen vacío: ${spec.id}`);
    const blob = [spec.resumen, ...spec.requiere, ...spec.campos, ...spec.valores].join("\n");
    for (const phrase of BANNED) {
      if (blob.includes(phrase)) throw new Error(`Plantilla vieja en ${spec.id}: ${phrase}`);
    }
    const label = spec.campos.join("|");
    const body = `${label}::${spec.valores.join("|")}`;
    const need = spec.requiere.join("|");
    if (labels.has(label)) throw new Error(`Etiquetas repetidas: ${spec.id}`);
    if (bodies.has(body)) throw new Error(`Pieza repetida: ${spec.id}`);
    if (summaries.has(spec.resumen)) throw new Error(`Resumen repetido: ${spec.id}`);
    if (needs.has(need)) throw new Error(`Requisitos repetidos: ${spec.id}`);
    labels.add(label);
    bodies.add(body);
    summaries.add(spec.resumen);
    needs.add(need);
  }
}

assertLote();
