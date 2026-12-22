import { useState } from "react";
import { SPEC_BY_ID } from "./index";
import type { ExtraSpec } from "./types";

// shortcut: one renderer paints every referencia. Move a ficha to its own preview when that component ships in the portal.

type Row = { campo: string; valor: string };

function rowsOf(spec: ExtraSpec): Row[] {
  return spec.campos.map((campo, index) => ({ campo, valor: spec.valores[index] ?? "" }));
}

export function Extra({ id }: { id: string }) {
  const spec = SPEC_BY_ID.get(id);
  if (!spec) {
    return (
      <div className="sp sp-pad">
        <p className="sp-muestra">Esta referencia no está en el lote.</p>
      </div>
    );
  }
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">{spec.nombre}</h2>
      <p className="sp-muestra">Referencia en desarrollo. Los datos son de muestra.</p>
      <Body spec={spec} />
    </div>
  );
}

function Body({ spec }: { spec: ExtraSpec }) {
  const rows = rowsOf(spec);
  switch (spec.kind) {
    case "aviso":
      return (
        <article className="sp-banner">
          <p>
            {rows[0]?.campo}: {rows[0]?.valor}
          </p>
          <ul className="sp-list">
            {rows.slice(1).map((row, index) => (
              <li key={index}>
                {row.campo}: {row.valor}
              </li>
            ))}
          </ul>
        </article>
      );
    case "lista":
      return (
        <ul className="sp-list">
          {rows.map((row, index) => (
            <li key={index}>
              {row.campo}: {row.valor}
            </li>
          ))}
        </ul>
      );
    case "tabla":
      return <Tabla rows={rows} headers={["Dato", "Muestra"]} />;
    case "horario":
      return <Tabla rows={rows} headers={["Bloque", "Horario"]} />;
    case "pasos":
      return <Pasos rows={rows} />;
    case "ficha":
      return (
        <dl className="sp-facts">
          {rows.map((row, index) => (
            <div key={index}>
              <dt>{row.campo}</dt>
              <dd>{row.valor}</dd>
            </div>
          ))}
        </dl>
      );
    case "formulario":
      return <Formulario rows={rows} />;
    case "chips":
      return <Chips rows={rows} />;
    case "nota":
      return (
        <div className="sp-note">
          {rows.map((row, index) => (
            <p key={index}>
              {row.campo} {row.valor}
            </p>
          ))}
        </div>
      );
    case "estado":
      return <Estado rows={rows} />;
    default:
      return null;
  }
}

function Tabla({ rows, headers }: { rows: Row[]; headers: [string, string] }) {
  return (
    <div className="sp-table-wrap">
      <table className="sp-table">
        <thead>
          <tr>
            <th>{headers[0]}</th>
            <th>{headers[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <th scope="row">{row.campo}</th>
              <td>{row.valor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pasos({ rows }: { rows: Row[] }) {
  const [now, setNow] = useState(0);
  return (
    <>
      <ol className="sp-steps">
        {rows.map((row, index) => (
          <li key={index} className={index === now ? "is-now" : undefined}>
            {index + 1}. {row.campo}: {row.valor}
          </li>
        ))}
      </ol>
      <div className="sp-controls">
        <button className="sp-btn" type="button" onClick={() => setNow((value) => (value + 1) % rows.length)}>
          Siguiente paso
        </button>
      </div>
    </>
  );
}

function Formulario({ rows }: { rows: Row[] }) {
  const [status, setStatus] = useState("");
  return (
    <form
      className="sp-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const missing = rows.some((_, index) => !String(data.get(`c${index}`) ?? "").trim());
        setStatus(missing ? "Completa los campos de muestra." : "Nada se envió: el formulario no está conectado.");
      }}
    >
      {rows.map((row, index) => (
        <label className="sp-field" key={index}>
          {row.campo}
          <input name={`c${index}`} placeholder={row.valor} />
        </label>
      ))}
      <button className="sp-btn" type="submit">
        Probar formulario
      </button>
      {status ? <p role="status">{status}</p> : null}
    </form>
  );
}

function Chips({ rows }: { rows: Row[] }) {
  const [on, setOn] = useState(0);
  return (
    <>
      <div className="sp-chips">
        {rows.map((row, index) => (
          <button key={index} type="button" aria-pressed={index === on} onClick={() => setOn(index)}>
            {row.campo}
          </button>
        ))}
      </div>
      <p className="sp-muestra">{rows[on]?.valor}</p>
    </>
  );
}

function Estado({ rows }: { rows: Row[] }) {
  const [index, setIndex] = useState(0);
  const current = rows[index] ?? rows[0];
  return (
    <label className="sp-field">
      Situación de muestra
      <select value={String(index)} onChange={(event) => setIndex(Number(event.target.value))}>
        {rows.map((row, option) => (
          <option key={option} value={String(option)}>
            {row.campo}
          </option>
        ))}
      </select>
      <span role="status">{current?.valor}</span>
    </label>
  );
}
