export type Lane = "existente" | "desarrollo";

export type CatalogEntry = {
  id: string;
  nombre: string;
  lane: Lane;
  resumen: string;
  requiere: string[];
  donde: string;
  uso: string;
};

export function resolveLane(base: Lane, override: unknown): Lane {
  if (override === "existente" || override === "desarrollo") return override;
  return base;
}

export function parseOverrides(raw: string | null):
  | { ok: true; map: Record<string, Lane> }
  | { ok: false } {
  if (!raw) return { ok: true, map: {} };
  try {
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== "object" || Array.isArray(data)) return { ok: false };
    const map: Record<string, Lane> = {};
    for (const [key, value] of Object.entries(data)) {
      if (value === "existente" || value === "desarrollo") map[key] = value;
    }
    return { ok: true, map };
  } catch {
    return { ok: false };
  }
}

export function visibleEntries<T extends CatalogEntry>(
  entries: T[],
  overrides: Record<string, Lane>,
  zona: Lane,
  query: string,
): T[] {
  const q = query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (resolveLane(entry.lane, overrides[entry.id]) !== zona) return false;
    if (!q) return true;
    return `${entry.nombre} ${entry.resumen} ${entry.id}`.toLowerCase().includes(q);
  });
}
