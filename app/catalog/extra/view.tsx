import { useState } from "react";
import { SPEC_BY_ID } from "./index";
import type { ExtraSpec } from "./types";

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
  switch (spec.kind) {
    case "aviso":
      return (
        <article className="sp-banner">
          <p>{spec.campos[0]}</p>
          <ul className="sp-list">
            {spec.campos.slice(1).map((campo) => <li key={campo}>{campo}</li>)}
          </ul>
        </article>
      );
    case "lista":
      return (
        <ul className="sp-list">
          {spec.campos.map((campo) => <li key={campo}>{campo}</li>)}
        </ul>
      );
    case "tabla":
    case "horario":
      return <Tabla campos={spec.campos} horario={spec.kind === "horario"} />;
    case "pasos":
      return <Pasos campos={spec.campos} />;
    case "ficha":
      return (
        <dl>
          {spec.campos.map((campo) => (
            <div key={campo}>
              <dt>{campo}</dt>
              <dd>Valor de muestra</dd>
            </div>
          ))}
        </dl>
      );
    case "formulario":
      return <Formulario campos={spec.campos} />;
    case "chips":
      return <Chips campos={spec.campos} />;
    case "nota":
      return (
        <div className="sp-note">
          {spec.campos.map((campo) => <p key={campo}>{campo}</p>)}
        </div>
      );
    case "estado":
      return <Estado campos={spec.campos} />;
    default:
      return null;
  }
}

function Tabla({ campos, horario }: { campos: string[]; horario: boolean }) {
  return (
    <div className="sp-table-wrap">
      <table className="sp-table">
        <thead>
          <tr>
            <th>{horario ? "Bloque" : "Campo"}</th>
            <th>Valor de muestra</th>
          </tr>
        </thead>
        <tbody>
          {campos.map((campo, index) => (
            <tr key={campo}>
              <th scope="row">{campo}</th>
              <td>{horario ? "Horario de muestra" : `Muestra ${index + 1}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pasos({ campos }: { campos: string[] }) {
  const [now, setNow] = useState(0);
  return (
    <>
      <ol className="sp-steps">
        {campos.map((campo, index) => (
          <li key={campo} className={index === now ? "is-now" : undefined}>
            {index + 1}. {campo}
          </li>
        ))}
      </ol>
      <div className="sp-controls">
        <button className="sp-btn" type="button" onClick={() => setNow((value) => (value + 1) % campos.length)}>
          Siguiente paso
        </button>
      </div>
    </>
  );
}

function Formulario({ campos }: { campos: string[] }) {
  const [status, setStatus] = useState("");
  return (
    <form
      className="sp-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const missing = campos.some((_, index) => !String(data.get(`c${index}`) ?? "").trim());
        setStatus(missing ? "Completa los campos de muestra." : "Nada se envió: el formulario no está conectado.");
      }}
    >
      {campos.map((campo, index) => (
        <label className="sp-field" key={campo}>
          {campo}
          <input name={`c${index}`} />
        </label>
      ))}
      <button className="sp-btn" type="submit">Probar formulario</button>
      {status ? <p role="status">{status}</p> : null}
    </form>
  );
}

function Chips({ campos }: { campos: string[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="sp-chips">
      {campos.map((campo, index) => (
        <button key={campo} type="button" aria-pressed={index === on} onClick={() => setOn(index)}>
          {campo}
        </button>
      ))}
    </div>
  );
}

function Estado({ campos }: { campos: string[] }) {
  const [value, setValue] = useState(campos[0] ?? "");
  return (
    <label className="sp-field">
      Estado de muestra
      <select value={value} onChange={(event) => setValue(event.target.value)}>
        {campos.map((campo) => <option key={campo}>{campo}</option>)}
      </select>
      <span role="status">Estado de muestra: {value}.</span>
    </label>
  );
}
