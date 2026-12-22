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

function assertLote() {
  if (SPECS.length !== 500 || SPEC_BY_ID.size !== 500) {
    throw new Error("El lote de referencias debe tener 500 fichas con id único.");
  }
  for (const spec of SPECS) {
    if (!/^ref-[a-e]-\d{3}$/.test(spec.id)) throw new Error(`Id fuera de lote: ${spec.id}`);
    if (!KINDS.has(spec.kind) || spec.campos.length !== 3 || spec.requiere.length < 2) {
      throw new Error(`Ficha incompleta: ${spec.id}`);
    }
    if (!spec.resumen.toLowerCase().includes("muestra")) throw new Error(`Sin marca de muestra: ${spec.id}`);
  }
}

assertLote();
