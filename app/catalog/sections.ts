export const SECTIONS = [
  { id: "sitio", nombre: "Sitio" },
  { id: "tramites", nombre: "Trámites" },
  { id: "aula", nombre: "Aula" },
  { id: "tutoria", nombre: "Tutoría" },
  { id: "comunicacion", nombre: "Comunicación" },
  { id: "acervo", nombre: "Biblioteca y vida" },
  { id: "interfaz", nombre: "Interfaz" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

const SECTION_IDS = new Set<string>(SECTIONS.map((section) => section.id));

const DICTIONARY_SECTION: Record<string, SectionId> = {
  encabezado: "sitio",
  hero: "sitio",
  accesos: "sitio",
  "tarjeta-tema": "sitio",
  "tarjeta-aviso": "sitio",
  carril: "sitio",
  recorrido: "sitio",
  pie: "sitio",
  "hero-interior": "sitio",
  migas: "sitio",
  servicios: "sitio",
  nota: "sitio",
  "ficha-persona": "sitio",
  "banner-aviso": "sitio",
  convocatoria: "sitio",
  "lista-enlaces": "sitio",
  boton: "sitio",
  acceso: "sitio",
  calendario: "sitio",
  "chips-area": "sitio",
  "marco-medio": "sitio",
  indice: "sitio",
  directorio: "sitio",
  "pasos-tramite": "tramites",
  requisitos: "tramites",
  documento: "tramites",
  buscador: "tramites",
  ventanilla: "tramites",
  confirmacion: "tramites",
  horario: "aula",
  "ficha-materia": "aula",
  "tabla-cursos": "aula",
  actividad: "aula",
  avance: "aula",
  periodo: "aula",
  "franja-urgente": "comunicacion",
  preguntas: "comunicacion",
  "alerta-plantel": "comunicacion",
  contacto: "comunicacion",
  biblioteca: "acervo",
  filtro: "interfaz",
  "estado-contenido": "interfaz",
  paginacion: "interfaz",
  "seccion-vacia": "interfaz",
  esqueleto: "interfaz",
  "tipo-enlace": "interfaz",
  loader: "sitio",
  "menu-mega": "sitio",
  "buscador-sitio": "sitio",
  "hero-video": "sitio",
  banda: "sitio",
  "audiencia-fija": "sitio",
  revelado: "interfaz",
  estacion: "acervo",
};

export const KIND_LABELS = {
  aviso: "Avisos",
  lista: "Listas",
  tabla: "Tablas",
  pasos: "Pasos",
  ficha: "Fichas",
  formulario: "Formularios",
  chips: "Opciones",
  nota: "Notas",
  horario: "Horarios",
  estado: "Estados",
} as const;

const GROUP_ORDER = ["Piezas", ...Object.values(KIND_LABELS)];

export function mappedSection(id: string): SectionId | undefined {
  if (id.startsWith("ref-a-")) return "tramites";
  if (id.startsWith("ref-b-")) return "aula";
  if (id.startsWith("ref-c-")) return "tutoria";
  if (id.startsWith("ref-d-")) return "comunicacion";
  if (id.startsWith("ref-e-")) return "acervo";
  return DICTIONARY_SECTION[id];
}

export function sectionOf(id: string): SectionId {
  return mappedSection(id) ?? "sitio";
}

export function resolveSection(param: string | null, entries: { id: string }[], currentId: string | null): SectionId {
  const present = new Set(entries.map((entry) => sectionOf(entry.id)));
  const paramOk = param !== null && SECTION_IDS.has(param) && present.has(param as SectionId);
  if (currentId && entries.some((entry) => entry.id === currentId)) {
    const own = sectionOf(currentId);
    if (!paramOk || param === own) return own;
    return param as SectionId;
  }
  if (paramOk) return param as SectionId;
  return SECTIONS.find((section) => present.has(section.id))?.id ?? "sitio";
}

export function layoutSections<T extends { id: string }>(
  entries: T[],
  groupOf: (id: string) => string | undefined,
): { id: SectionId; nombre: string; groups: { label: string; entries: T[] }[] }[] {
  return SECTIONS.map((section) => {
    const rows = entries.filter((entry) => sectionOf(entry.id) === section.id);
    const buckets = new Map<string, T[]>();
    for (const entry of rows) {
      const label = groupOf(entry.id) ?? "Piezas";
      const bucket = buckets.get(label) ?? [];
      bucket.push(entry);
      buckets.set(label, bucket);
    }
    const groups = [...buckets.entries()]
      .sort((left, right) => GROUP_ORDER.indexOf(left[0]) - GROUP_ORDER.indexOf(right[0]))
      .map(([label, groupEntries]) => ({ label, entries: groupEntries }));
    return { id: section.id, nombre: section.nombre, groups };
  }).filter((section) => section.groups.some((group) => group.entries.length > 0));
}
