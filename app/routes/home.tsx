import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { ENTRIES as PORTAL_ENTRIES } from "../catalog/dictionary";
import { EXTRA_ENTRIES, SPEC_BY_ID } from "../catalog/extra";
import { Extra } from "../catalog/extra/view";
import { parseOverrides, resolveLane, visibleEntries, type Lane } from "../catalog/lane";
import { PREVIEWS } from "../catalog/previews";
import { KIND_LABELS, SECTIONS, layoutSections, resolveSection, sectionOf } from "../catalog/sections";
import type { Route } from "./+types/home";

// shortcut: lane overrides live in this browser only. Export JSON to carry them; to commit, copy lane into dictionary.ts or the extra batch.
const STORE = "cch-catalogo-estados";
const ENTRIES = [...PORTAL_ENTRIES, ...EXTRA_ENTRIES];

const VISTAS = {
  celular: { w: 390, h: 780, label: "Celular" },
  tableta: { w: 768, h: 900, label: "Tableta" },
  web: { w: 1280, h: 760, label: "Web" },
} as const;

type Vista = keyof typeof VISTAS;
type Panel = "uso" | "requiere" | "instalar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Catálogo de componentes · CCH Sur" },
    { name: "description", content: "Mesa para ver, probar y aprobar los componentes del portal CCH Sur." },
  ];
}

function readStore(): { ok: true; map: Record<string, Lane> } | { ok: false } {
  try {
    return parseOverrides(localStorage.getItem(STORE));
  } catch {
    return { ok: false };
  }
}

export default function Home() {
  const [params, setParams] = useSearchParams();
  const [overrides, setOverrides] = useState<Record<string, Lane>>({});
  const [storeOk, setStoreOk] = useState(true);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const fitRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const zona: Lane = params.get("zona") === "desarrollo" ? "desarrollo" : "existente";
  const rawVista = params.get("vista");
  const vistaKey: Vista = rawVista === "celular" || rawVista === "tableta" ? rawVista : "web";
  const rawPanel = params.get("panel");
  const panel: Panel = rawPanel === "requiere" || rawPanel === "instalar" ? rawPanel : "uso";
  const query = params.get("q") ?? "";
  const vista = VISTAS[vistaKey];

  useEffect(() => {
    const stored = readStore();
    setStoreOk(stored.ok);
    if (stored.ok) setOverrides(stored.map);
  }, []);

  useEffect(() => {
    setCopied(false);
  }, [params]);

  useEffect(() => {
    const box = fitRef.current;
    if (!box) return;
    const measure = () => {
      const next = Math.min(box.clientWidth / vista.w, box.clientHeight / vista.h);
      setScale(Number.isFinite(next) && next > 0 ? next : 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [vista.w, vista.h, zona, query]);

  const setParam = (key: string, value: string) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      const clear =
        !value ||
        (key === "zona" && value === "existente") ||
        (key === "vista" && value === "web") ||
        (key === "panel" && value === "uso");
      if (clear) next.delete(key);
      else next.set(key, value);
      if (key === "zona") {
        next.delete("seccion");
        next.delete("id");
      }
      return next;
    }, { replace: true });
  };

  const zoneEntries = visibleEntries(ENTRIES, overrides, zona, "");
  const matches = visibleEntries(ENTRIES, overrides, zona, query);
  const requested = params.get("id");
  const sectionId = resolveSection(params.get("seccion"), zoneEntries, query.trim() ? null : requested);
  const shown = query.trim() ? matches : matches.filter((entry) => sectionOf(entry.id) === sectionId);
  const chipPool = query.trim() ? matches : zoneEntries;
  const blocks = layoutSections(shown, (id) => {
    const kind = SPEC_BY_ID.get(id)?.kind;
    return kind ? KIND_LABELS[kind] : undefined;
  });
  const selected = shown.find((entry) => entry.id === requested) ?? shown[0] ?? null;
  const selectedKind = selected ? SPEC_BY_ID.get(selected.id)?.kind : undefined;
  const Preview = selected ? PREVIEWS[selected.id] : undefined;
  const lane = selected ? resolveLane(selected.lane, overrides[selected.id]) : zona;
  const counts = {
    existente: ENTRIES.filter((entry) => resolveLane(entry.lane, overrides[entry.id]) === "existente").length,
    desarrollo: ENTRIES.filter((entry) => resolveLane(entry.lane, overrides[entry.id]) === "desarrollo").length,
  };

  const save = (map: Record<string, Lane>) => {
    try {
      localStorage.setItem(STORE, JSON.stringify(map));
      setOverrides(map);
      setStoreOk(true);
      return true;
    } catch {
      setStoreOk(false);
      return false;
    }
  };

  const move = (nextLane: Lane) => {
    if (!selected) return;
    const id = selected.id;
    const map = { ...overrides, [id]: nextLane };
    if (!save(map)) return;
    setNote(nextLane === "existente" ? "Quedó en existentes, en este navegador." : "Volvió a desarrollo, en este navegador.");
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("id", id);
      if (nextLane === "desarrollo") next.set("zona", "desarrollo");
      else next.delete("zona");
      return next;
    }, { replace: true });
  };

  const exportDictionary = () => {
    const body = ENTRIES.map((entry) => ({
      id: entry.id,
      nombre: entry.nombre,
      lane: resolveLane(entry.lane, overrides[entry.id]),
      seccion: sectionOf(entry.id),
      resumen: entry.resumen,
      requiere: entry.requiere,
      donde: entry.donde,
      uso: entry.uso,
    }));
    const url = URL.createObjectURL(new Blob([JSON.stringify(body, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "catalogo-cch.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <a className="skip" href="#escenario">Saltar al escenario</a>
      <header className="top">
        <div className="top-inner">
          <a className="lockup" href="/">
            <img src="/assets/logo-cch-sur-blanco.png" alt="" />
            <h1>Catálogo de componentes</h1>
          </a>
          <div className="top-tools">
            <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="q">Buscar componente</label>
              <input id="q" value={query} onChange={(event) => setParam("q", event.target.value)} />
            </form>
            <fieldset className="seg">
              <legend className="sr">Zona</legend>
              {(["existente", "desarrollo"] as const).map((item) => (
                <span key={item}>
                  <input
                    id={`zona-${item}`}
                    type="radio"
                    name="zona"
                    checked={zona === item}
                    onChange={() => setParam("zona", item)}
                  />
                  <label htmlFor={`zona-${item}`}>
                    {item === "existente" ? `Existentes ${counts[item]}` : `En desarrollo ${counts[item]}`}
                  </label>
                </span>
              ))}
            </fieldset>
          </div>
        </div>
      </header>
      <main className="work">
        <fieldset className="seg sections">
          <legend className="sr">Sección</legend>
          {SECTIONS.filter((section) => chipPool.some((entry) => sectionOf(entry.id) === section.id)).map((section) => {
            const count = chipPool.filter((entry) => sectionOf(entry.id) === section.id).length;
            return (
              <span key={section.id}>
                <input
                  id={`seccion-${section.id}`}
                  type="radio"
                  name="seccion"
                  checked={!query.trim() && sectionId === section.id}
                  onChange={() => {
                    setParams((prev) => {
                      const next = new URLSearchParams(prev);
                      next.set("seccion", section.id);
                      next.delete("q");
                      next.delete("id");
                      return next;
                    }, { replace: true });
                  }}
                />
                <label htmlFor={`seccion-${section.id}`}>{section.nombre} {count}</label>
              </span>
            );
          })}
        </fieldset>
        <nav className="list" aria-label="Componentes">
          {shown.length === 0 ? (
            <div className="empty">
              <p>{query ? "Nada coincide con esa búsqueda." : "Esta sección está vacía."}</p>
              {query ? <button className="btn-quiet" type="button" onClick={() => setParam("q", "")}>Limpiar búsqueda</button> : null}
            </div>
          ) : (
            <>
              {query.trim() ? <p className="list-kind">Resultados en todas las secciones.</p> : null}
              {blocks.map((block) => (
                <div key={block.id}>
                  {query.trim() ? <h3>{block.nombre}</h3> : null}
                  {block.groups.map((group) => {
                    const titled = block.groups.length > 1 || group.label !== "Piezas";
                    return (
                      <div key={group.label}>
                        {titled ? (query.trim() ? <p className="list-kind">{group.label} {group.entries.length}</p> : <h3>{group.label} {group.entries.length}</h3>) : null}
                        {group.entries.map((entry) => (
                          <button
                            key={entry.id}
                            type="button"
                            aria-current={selected?.id === entry.id ? "true" : undefined}
                            onClick={() => setParam("id", entry.id)}
                          >
                            <strong>{entry.nombre}</strong>
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </>
          )}
        </nav>
        <section className="detail" aria-labelledby="componente-titulo">
          {!storeOk ? <p className="banner-error" role="alert">No pude leer los estados guardados. Se usa el diccionario original.</p> : null}
          {selected ? (
            <>
              <div className="detail-head">
                <div>
                  <h2 id="componente-titulo">{selected.nombre}</h2>
                  <p className="where">
                    {SECTIONS.find((section) => section.id === sectionOf(selected.id))?.nombre}
                    {selectedKind ? ` · ${KIND_LABELS[selectedKind]}` : ""}
                  </p>
                  <p>{selected.resumen}</p>
                  {selected.lane !== lane ? (
                    <p className="where">
                      {lane === "existente"
                        ? "Aprobado en este navegador. El código sigue en el catálogo hasta pasarlo al portal."
                        : "Regresó a desarrollo en este navegador."}
                    </p>
                  ) : null}
                </div>
                <div className="actions">
                  {lane === "desarrollo" ? (
                    <button className="btn" type="button" onClick={() => move("existente")}>Publicar en existentes</button>
                  ) : (
                    <button className="btn-quiet" type="button" onClick={() => move("desarrollo")}>Mover a desarrollo</button>
                  )}
                  <button className="btn-quiet" type="button" onClick={exportDictionary}>Exportar diccionario</button>
                  <button
                    className="btn-quiet"
                    type="button"
                    onClick={() => {
                      try {
                        localStorage.removeItem(STORE);
                        setOverrides({});
                        setStoreOk(true);
                        setNote("Volviste al diccionario original.");
                      } catch {
                        setStoreOk(false);
                      }
                    }}
                  >
                    Restablecer
                  </button>
                </div>
              </div>
              <p role="status">{note}</p>
              <fieldset className="seg">
                <legend>Ancho del componente</legend>
                {(Object.keys(VISTAS) as Vista[]).map((key) => (
                  <span key={key}>
                    <input id={`vista-${key}`} type="radio" name="vista" checked={vistaKey === key} onChange={() => setParam("vista", key)} />
                    <label htmlFor={`vista-${key}`}>{VISTAS[key].label}, {VISTAS[key].w} px</label>
                  </span>
                ))}
              </fieldset>
              <p className="where">Cortes del portal: 640, 760 y 1200. El escenario usa el ancho real y lo encoge para que quepa.</p>
              <div className="stage-fit" id="escenario" ref={fitRef}>
                <div className="stage-scaler" style={{ width: vista.w * scale, height: vista.h * scale }}>
                  <div className="stage-canvas" style={{ width: vista.w, height: vista.h, transform: `scale(${scale})` }}>
                    {Preview ? <Preview /> : <Extra key={selected.id} id={selected.id} />}
                  </div>
                </div>
              </div>
              <div className="docs">
                <fieldset className="seg doc-seg">
                  <legend className="sr">Ficha</legend>
                  {(["uso", "requiere", "instalar"] as const).map((item) => (
                    <span key={item}>
                      <input id={`panel-${item}`} type="radio" name="panel" checked={panel === item} onChange={() => setParam("panel", item)} />
                      <label htmlFor={`panel-${item}`}>{item === "uso" ? "Cómo se ocupa" : item === "requiere" ? "Qué requiere" : "Cómo se instala"}</label>
                    </span>
                  ))}
                </fieldset>
                {panel === "uso" ? (
                  <>
                    <button
                      className="btn-quiet"
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(selected.uso);
                          setCopied(true);
                        } catch {
                          setCopied(false);
                        }
                      }}
                    >
                      {copied ? "Copiado" : "Copiar uso"}
                    </button>
                    <pre className="code"><code>{selected.uso}</code></pre>
                  </>
                ) : null}
                {panel === "requiere" ? (
                  <ul className="req">{selected.requiere.map((item) => <li key={item}>{item}</li>)}</ul>
                ) : null}
                {panel === "instalar" ? (
                  <>
                    <p>En componentes-cch, como está en el README:</p>
                    <pre className="code"><code>{"npm install\nnpm run dev"}</code></pre>
                    <p className="where">Abre http://localhost:5173</p>
                    {selected.lane === "existente" ? (
                      <>
                        <p>En cch-sur-portal, donde vive este bloque:</p>
                        <pre className="code"><code>{"npm install\nnpm run dev"}</code></pre>
                        <p className="where">Abre http://127.0.0.1:5173/</p>
                      </>
                    ) : (
                      <p>Todavía no está en el portal. Cuando se apruebe, el botón de arriba lo mueve a existentes en este navegador.</p>
                    )}
                    <p className="where">Archivo: {selected.donde}</p>
                  </>
                ) : null}
              </div>
            </>
          ) : (
            <p className="empty">Elige un componente o limpia la búsqueda.</p>
          )}
        </section>
      </main>
    </>
  );
}
