export const EXTRA_KINDS = [
  "aviso",
  "lista",
  "tabla",
  "pasos",
  "ficha",
  "formulario",
  "chips",
  "nota",
  "horario",
  "estado",
] as const;

export type ExtraKind = (typeof EXTRA_KINDS)[number];

export type ExtraSpec = {
  id: string;
  nombre: string;
  resumen: string;
  requiere: string[];
  kind: ExtraKind;
  campos: string[];
  valores: string[];
};
