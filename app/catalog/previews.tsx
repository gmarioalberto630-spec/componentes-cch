import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

function stop(event: { preventDefault: () => void }) {
  event.preventDefault();
}

function Muestra({ children }: { children: string }) {
  return <p className="sp-muestra">{children}</p>;
}

function Who({ children }: { children: string }) {
  return (
    <a className="sp-who" href="#informacion-general" onClick={stop}>
      {children}
      <span className="sp-who-ico" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </span>
    </a>
  );
}

const SECCIONES = ["Alumnos", "Profesores", "Servicios", "Seguridad", "Sitios UNAM", "Planteles CCH", "Directorio"];
const AREAS = ["Matemáticas", "Ciencias experimentales", "Histórico-sociales", "Talleres de lenguaje"];

export function Encabezado() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sp">
      <header className="sp-header">
        <a className="sp-brand" href="#inicio" onClick={stop}>
          <img src="/assets/logo-cch-sur-oro.png" alt="CCH Sur" />
        </a>
        <button className="sp-burger" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span className="sr">Menú</span>
          <span className="sp-burger-ico" />
        </button>
        <nav className={open ? "sp-nav is-open" : "sp-nav"} aria-label="Secciones del plantel">
          {SECCIONES.map((item) => (
            <a key={item} href={`#${item}`} onClick={stop}>{item}</a>
          ))}
        </nav>
      </header>
    </div>
  );
}

export function Hero() {
  return (
    <div className="sp">
      <section className="sp-hero">
        <img src="/assets/hero-fi-poster.jpg" alt="" />
        <div className="sp-hero-copy">
          <h2>CCH Sur, <span className="sp-mark">comunidad</span> que transforma</h2>
          <p>Un espacio para aprender, crear y participar. Consulta avisos, trámites y la vida del plantel en un solo lugar.</p>
          <Who>Ver información</Who>
        </div>
      </section>
    </div>
  );
}

export function Accesos() {
  const clips = [
    ["sp-clip", "Información General", "Avisos, convocatorias y comunicados del plantel."],
    ["sp-clip sp-clip-paper", "Recursos para el Alumno", "Materiales, guías y apoyos para tu formación."],
    ["sp-clip sp-clip-deep", "Publicaciones", "Revistas y materiales editoriales del plantel."],
    ["sp-clip sp-clip-slate", "Gacetas UNAM", "Medios y gacetas de la comunidad universitaria."],
  ];
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">¿Qué buscas hoy?</h2>
      <div className="sp-clips">
        {clips.map(([kind, title, text]) => (
          <a key={title} className={kind} href="#seccion" onClick={stop}>
            <strong>{title}</strong>
            <span>{text}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function TarjetaTema() {
  return (
    <div className="sp sp-pad">
      <div className="sp-mosaic">
        <a className="sp-topic sp-topic-gold" href="#tema" onClick={stop}>
          <strong>Agenda Cultural Diciembre</strong>
          <small>Comunicado del plantel</small>
        </a>
        <a className="sp-topic sp-topic-sky" href="#tema" onClick={stop}>
          <strong>Convocatoria FREM 2026</strong>
          <small>Convocatoria</small>
        </a>
      </div>
    </div>
  );
}

export function TarjetaAviso() {
  return (
    <div className="sp sp-pad">
      <a className="sp-news" href="https://www.cch-sur.unam.mx/" target="_blank" rel="noopener noreferrer">
        <span>
          <time>Documento</time>
          <h3>Autenticación de Correo Institucional</h3>
        </span>
        <img src="/assets/campus-cch-sur.jpg" alt="Edificio del plantel con murales iluminados al atardecer" />
      </a>
    </div>
  );
}

const AVISOS = ["Agenda Cultural Diciembre", "Convocatoria FREM 2026", "Diálogos Académicos", "Manual de Servicios"];

export function Carril() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollBy({ left: direction * 220, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="sp sp-pad">
      <div className="sp-controls">
        <button type="button" onClick={() => move(-1)}>Anterior</button>
        <button type="button" onClick={() => move(1)}>Siguiente</button>
      </div>
      <div className="sp-rail" ref={ref} tabIndex={0} aria-label="Publicaciones">
        {AVISOS.map((title) => (
          <a key={title} className="sp-news" href="#aviso" onClick={stop}>
            <span>
              <time>Publicación</time>
              <h3>{title}</h3>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Recorrido() {
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Recorrido virtual CCH Sur</h2>
      <p className="sp-intro">Un plantel con historia, arte y comunidad.</p>
      <a className="sp-shot" href="https://www.cch-sur.unam.mx/recorrido-cch-sur.html" target="_blank" rel="noopener noreferrer">
        <img src="/assets/campus-cch-sur.jpg" alt="Edificio del plantel con murales iluminados al atardecer" />
        <span>Abrir el recorrido</span>
      </a>
    </div>
  );
}

export function Pie() {
  const [reduced, setReduced] = useState(false);
  return (
    <div className={reduced ? "sp is-reduced" : "sp"}>
      <footer className="sp-footer">
        <div className="sp-footer-grid">
          <div>
            <img src="/assets/logo-cch-sur-azul.png" alt="" />
            <p className="sp-word">CCH Sur</p>
            <p>Comunidad que transforma</p>
            <h3>Ubicación</h3>
            <p>Campus Sur, Coyoacán, Ciudad de México.</p>
          </div>
          <div>
            <h3>Secciones</h3>
            <ul>
              <li><a href="#avisos" onClick={stop}>Avisos</a></li>
              <li><a href="#experiencia" onClick={stop}>Experiencia</a></li>
              <li><a href="#ubicacion" onClick={stop}>Ubicación</a></li>
            </ul>
          </div>
          <div>
            <h3>Accesos</h3>
            <ul>
              <li><a href="#alumnos" onClick={stop}>Alumnos</a></li>
              <li><a href="#admin" onClick={stop}>Administración</a></li>
            </ul>
          </div>
          <div>
            <h3>Privacidad</h3>
            <ul>
              <li><a href="#ubicacion" onClick={stop}>Aviso integral</a></li>
              <li><a href="#ubicacion" onClick={stop}>Aviso simplificado</a></li>
              <li><a href="#ubicacion" onClick={stop}>Código de ética</a></li>
            </ul>
          </div>
        </div>
        <div className="sp-base">
          <p>©2026 CCH Sur</p>
          <button type="button" aria-pressed={reduced} onClick={() => setReduced((value) => !value)}>
            Reducir animaciones
          </button>
        </div>
      </footer>
    </div>
  );
}

export function HeroInterior() {
  return (
    <div className="sp">
      <header className="sp-pagehead">
        <h2>Alumnos</h2>
        <p>Servicios escolares, áreas académicas, bienestar y recursos del plantel en un solo lugar.</p>
      </header>
    </div>
  );
}

export function Migas() {
  return (
    <div className="sp">
      <nav className="sp-crumbs" aria-label="Migas">
        <ol>
          <li><a href="#inicio" onClick={stop}>Inicio</a></li>
          <li aria-current="page">Alumnos</li>
        </ol>
      </nav>
    </div>
  );
}

export function Servicios() {
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Servicios escolares</h2>
      <div className="sp-svc">
        <img src="/assets/campus-cch-sur.jpg" alt="Edificio del plantel con murales iluminados al atardecer" />
        <div className="sp-links">
          {["Calendario escolar", "Becas y movilidad", "Servicio social", "Titulación"].map((item) => (
            <a key={item} href="#tramite" onClick={stop}>{item}</a>
          ))}
          <a className="is-primary" href="https://www.dgae-siae.unam.mx/www_gate.php" target="_blank" rel="noopener noreferrer">
            Sistema Integral de Administración Escolar (SIAE)
          </a>
        </div>
      </div>
    </div>
  );
}

export function Nota() {
  return (
    <div className="sp sp-pad">
      <article className="sp-note">
        <h2>Defensoría de los Derechos Universitarios</h2>
        <p>Orientación sobre actos que afecten los derechos que otorga la normatividad universitaria, y la ruta de atención para quejas por violencia de género.</p>
        <div className="sp-links">
          <a href="https://www.defensoria.unam.mx/" target="_blank" rel="noopener noreferrer">Realiza tu denuncia</a>
          <a href="https://coordinaciongenero.unam.mx/ruta-atencion-violencia-genero/" target="_blank" rel="noopener noreferrer">Ruta de atención</a>
        </div>
        <p>Unidad Sur. Atención psicológica y jurídica. <a href="mailto:genero@defensoria.unam.mx">genero@defensoria.unam.mx</a></p>
      </article>
    </div>
  );
}

export function FichaPersona() {
  return (
    <div className="sp sp-pad">
      <article className="sp-person">
        <div className="sp-photo" role="img" aria-label="Foto de ejemplo, sin persona real">Foto de ejemplo</div>
        <div>
          <strong>Nombre de ejemplo</strong>
          <small>Consejera Técnica Propietaria Alumna</small>
        </div>
      </article>
      <Muestra>El cargo sale de la página de alumnos. El nombre no está publicado en este repo.</Muestra>
    </div>
  );
}

export function BannerAviso() {
  return (
    <div className="sp sp-pad">
      <article className="sp-banner">
        <time>Aviso</time>
        <h2>Agenda Cultural Diciembre</h2>
      </article>
    </div>
  );
}

export function Convocatoria() {
  return (
    <div className="sp sp-pad">
      <article className="sp-banner">
        <time>Convocatoria</time>
        <h2>Convocatoria FREM 2026</h2>
      </article>
      <Muestra>Sin fecha de cierre: el payload de muestra no trae deadline.</Muestra>
    </div>
  );
}

export function ListaEnlaces() {
  const links = [
    ["Defensoría", "https://www.defensoria.unam.mx/"],
    ["Ruta de atención", "https://coordinaciongenero.unam.mx/ruta-atencion-violencia-genero/"],
    ["SIAE", "https://www.dgae-siae.unam.mx/www_gate.php"],
  ];
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Enlaces publicados</h2>
      <ul className="sp-list">
        {links.map(([label, href]) => (
          <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
        ))}
      </ul>
    </div>
  );
}

export function Boton() {
  return (
    <div className="sp sp-pad">
      <Who>Ver información</Who>
    </div>
  );
}

export function Acceso() {
  const [note, setNote] = useState("");
  const [invalid, setInvalid] = useState(false);
  return (
    <div className="sp">
      <form
        className="sp-login"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const email = String(data.get("email") ?? "");
          const password = String(data.get("password") ?? "");
          const ok = email.includes("@") && password.length > 0;
          setInvalid(!ok);
          setNote(ok ? "Nada se envió. Este acceso no está conectado a la API." : "Escribe un correo válido y la contraseña.");
        }}
      >
        <div className="sp-login-head">
          <p>CCH Sur</p>
          <h2>Panel de administración</h2>
        </div>
        <label className="sp-field">
          Correo
          <input name="email" type="email" autoComplete="username" aria-invalid={invalid} />
        </label>
        <label className="sp-field">
          Contraseña
          <input name="password" type="password" autoComplete="current-password" aria-invalid={invalid} />
        </label>
        <button className="sp-btn" type="submit">Entrar</button>
        <p className="sp-note-line" role="status">{note}</p>
      </form>
    </div>
  );
}

export function FranjaUrgente() {
  return (
    <div className="sp">
      <p className="sp-urgent" role="status">
        <strong>Aviso de muestra.</strong>
        <span>En el portal solo lo publica el super admin, y caben tres en la portada.</span>
      </p>
    </div>
  );
}

export function CalendarioMes() {
  const [day, setDay] = useState<number | null>(null);
  const first = new Date(2026, 11, 1).getDay();
  const total = new Date(2027, 0, 0).getDate();
  const blanks = Array.from({ length: first }, (_, index) => index);
  const days = Array.from({ length: total }, (_, index) => index + 1);
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Diciembre 2026</h2>
      <Muestra>Mes de muestra. No es el calendario oficial del plantel.</Muestra>
      <div className="sp-cal" role="group" aria-label="Días de diciembre 2026">
        {["do", "lu", "ma", "mi", "ju", "vi", "sá"].map((label) => (
          <span key={label} className="sp-dow">{label}</span>
        ))}
        {blanks.map((item) => <span key={`b${item}`} />)}
        {days.map((item) => (
          <button key={item} type="button" aria-pressed={day === item} onClick={() => setDay(item)}>{item}</button>
        ))}
      </div>
      <p role="status">{day ? `${day} de diciembre de 2026, día marcado en la muestra.` : "Elige un día."}</p>
    </div>
  );
}

export function HorarioSemana() {
  const rows = [
    ["07:00", "Matemáticas", "Taller de lectura", "Historia", "Química", "Matemáticas"],
    ["09:00", "Historia", "Química", "Matemáticas", "Taller de lectura", "Historia"],
    ["11:00", "Educación física", "Inglés", "Biología", "Filosofía", "Orientación"],
  ];
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Semana de clases</h2>
      <Muestra>Horario de muestra. No es el horario de un grupo real.</Muestra>
      <div className="sp-table-wrap">
        <table className="sp-table">
          <caption className="sr">Horario de muestra de lunes a viernes</caption>
          <thead>
            <tr>
              {["Hora", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes"].map((head) => <th key={head} scope="col">{head}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) => index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={`${row[0]}-${cell}-${index}`}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FichaMateria() {
  return (
    <div className="sp sp-pad">
      <article className="sp-note">
        <p>Matemáticas</p>
        <h2>Matemáticas I</h2>
        <p>Programa de muestra para el primer semestre.</p>
        <p>Docente por asignar.</p>
      </article>
    </div>
  );
}

const PASOS = ["Identidad", "Documentos", "Revisión", "Acuse"];

export function PasosTramite() {
  const [step, setStep] = useState(0);
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Trámite de muestra</h2>
      <ol className="sp-steps">
        {PASOS.map((item, index) => (
          <li key={item} className={index === step ? "is-now" : undefined} aria-current={index === step ? "step" : undefined}>
            {index + 1}. {item}
          </li>
        ))}
      </ol>
      <div className="sp-controls">
        <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>Anterior</button>
        <button type="button" onClick={() => setStep((value) => Math.min(PASOS.length - 1, value + 1))} disabled={step === PASOS.length - 1}>Siguiente</button>
      </div>
    </div>
  );
}

export function Requisitos() {
  const items = ["Identificación", "Comprobante de inscripción", "Formato de la secretaría"];
  const [done, setDone] = useState<string[]>([]);
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Requisitos de muestra</h2>
      <ul className="sp-checks">
        {items.map((item) => (
          <li key={item}>
            <label>
              <input
                type="checkbox"
                checked={done.includes(item)}
                onChange={() => setDone((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])}
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FilaDocumento() {
  const [note, setNote] = useState("");
  return (
    <div className="sp sp-pad">
      <div className="sp-doc">
        <div>
          <p>PDF</p>
          <h2>Manual de Servicios</h2>
        </div>
        <button type="button" onClick={() => setNote("El archivo no está adjunto en el catálogo.")}>Abrir</button>
      </div>
      <p role="status">{note}</p>
    </div>
  );
}

const TRAMITES = ["Calendario escolar", "Becas y movilidad", "Servicio social", "Titulación", "SIAE"];

export function BuscadorTramites() {
  const [query, setQuery] = useState("");
  const found = TRAMITES.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="sp sp-pad">
      <label className="sp-field">
        Buscar trámite
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {found.length === 0 ? <p>Ningún trámite coincide.</p> : (
        <ul className="sp-list">{found.map((item) => <li key={item}>{item}</li>)}</ul>
      )}
    </div>
  );
}

const FAQ = [
  ["¿Dónde veo las convocatorias?", "En Información general, cuando están publicadas."],
  ["¿Quién publica un aviso urgente?", "Solo el super admin, y solo en la portada."],
  ["¿Qué hago si una sección no aparece?", "El menú solo muestra secciones con contenido publicado."],
];

export function Preguntas() {
  const [open, setOpen] = useState(0);
  return (
    <div className="sp sp-pad">
      {FAQ.map(([question, answer], index) => (
        <div key={question} className="sp-acc">
          <button type="button" aria-expanded={open === index} onClick={() => setOpen(index)}>
            {question}
          </button>
          {open === index ? <p>{answer}</p> : null}
        </div>
      ))}
    </div>
  );
}

export function Ventanilla() {
  const rows = [
    ["Lunes a jueves", "10:00 a 14:00", "Servicios escolares"],
    ["Viernes", "10:00 a 13:00", "Servicios escolares"],
  ];
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Ventanilla</h2>
      <Muestra>Horario de muestra. Confirma el vigente en el plantel.</Muestra>
      <table className="sp-table">
        <thead>
          <tr><th scope="col">Día</th><th scope="col">Horario</th><th scope="col">Servicio</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ChipsArea() {
  const [area, setArea] = useState(AREAS[0]);
  return (
    <div className="sp sp-pad">
      <div className="sp-chips" role="group" aria-label="Área">
        {AREAS.map((item) => (
          <button key={item} type="button" aria-pressed={area === item} onClick={() => setArea(item)}>{item}</button>
        ))}
      </div>
      <p role="status">Área elegida: {area}.</p>
    </div>
  );
}

export function AlertaPlantel() {
  return (
    <div className="sp sp-pad">
      <p className="sp-alert" role="status">
        <strong>Simulacro de muestra. </strong>
        Sigue la indicación del plantel. Este texto no fija un punto de reunión.
      </p>
    </div>
  );
}

export function MarcoMedio() {
  return (
    <div className="sp sp-pad">
      <figure className="sp-frame">
        <img src="/assets/campus-cch-sur.jpg" alt="Edificio del plantel con murales iluminados al atardecer" />
        <figcaption>Foto del campus en marco 16:9.</figcaption>
      </figure>
    </div>
  );
}

export function ContactoSeccion() {
  const [note, setNote] = useState("");
  const [invalid, setInvalid] = useState(false);
  return (
    <div className="sp sp-pad">
      <form
        className="sp-form"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const ok = String(data.get("asunto") ?? "").trim() && String(data.get("mensaje") ?? "").trim();
          setInvalid(!ok);
          setNote(ok ? "Nada se envió: el formulario no está conectado." : "Escribe el asunto y el mensaje.");
        }}
      >
        <label className="sp-field">
          Sección
          <select name="seccion">{SECCIONES.map((item) => <option key={item}>{item}</option>)}</select>
        </label>
        <label className="sp-field">
          Asunto
          <input name="asunto" aria-invalid={invalid} />
        </label>
        <label className="sp-field">
          Mensaje
          <textarea name="mensaje" rows={4} aria-invalid={invalid} />
        </label>
        <button className="sp-btn" type="submit">Dejar el mensaje</button>
        <p role="status">{note}</p>
      </form>
    </div>
  );
}

export function IndicePlantel() {
  const [current, setCurrent] = useState(SECCIONES[0]);
  return (
    <div className="sp">
      <nav className="sp-index" aria-label="Índice del plantel">
        {SECCIONES.map((item) => (
          <button key={item} type="button" aria-current={current === item ? "true" : undefined} onClick={() => setCurrent(item)}>
            {item}
          </button>
        ))}
      </nav>
    </div>
  );
}

export function TablaCursos() {
  const rows = [
    ["Matemáticas", "Taller de muestra", "2026-2"],
    ["Histórico-sociales", "Lectura de muestra", "2026-2"],
    ["Talleres de lenguaje", "Redacción de muestra", "2026-2"],
  ];
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Cursos de muestra</h2>
      <Muestra>Oferta de muestra. El cupo lo publica la coordinación.</Muestra>
      <div className="sp-table-wrap">
        <table className="sp-table">
          <thead>
            <tr><th scope="col">Área</th><th scope="col">Curso</th><th scope="col">Periodo</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => <tr key={row[1]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ActividadCultural() {
  return (
    <div className="sp sp-pad">
      <article className="sp-activity">
        <img src="/assets/campus-cch-sur.jpg" alt="" />
        <div>
          <h2>Agenda Cultural Diciembre</h2>
          <p>La sede y la hora las publica el plantel en la agenda.</p>
        </div>
      </article>
    </div>
  );
}

export function AvanceTramite() {
  return (
    <div className="sp sp-pad">
      <h2 className="sp-title">Inscripción de muestra</h2>
      <p>Paso <span className="sp-num">2</span> de <span className="sp-num">4</span>.</p>
      <meter min={0} max={4} value={2} aria-label="Paso 2 de 4">2 de 4</meter>
      <Muestra>No corresponde a un alumno real.</Muestra>
    </div>
  );
}

const CONVOCATORIAS = [
  ["Matemáticas", "Asesoría de muestra"],
  ["Ciencias experimentales", "Laboratorio de muestra"],
  ["Histórico-sociales", "Círculo de lectura de muestra"],
  ["Talleres de lenguaje", "Taller de redacción de muestra"],
];

export function FiltroConvocatorias() {
  const [areas, setAreas] = useState<string[]>([...AREAS]);
  const toggle = (area: string) => {
    setAreas((current) => current.includes(area) ? current.filter((item) => item !== area) : [...current, area]);
  };
  const found = CONVOCATORIAS.filter(([area]) => areas.includes(area));
  return (
    <div className="sp sp-pad">
      <div className="sp-chips">
        {AREAS.map((area) => (
          <button key={area} type="button" aria-pressed={areas.includes(area)} onClick={() => toggle(area)}>{area}</button>
        ))}
      </div>
      {found.length === 0 ? <p>Ninguna convocatoria de muestra en esas áreas.</p> : (
        <ul className="sp-list">{found.map(([, title]) => <li key={title}>{title}</li>)}</ul>
      )}
    </div>
  );
}

const ESTADOS = ["borrador", "pendiente", "publicado", "rechazado"] as const;

export function EstadoContenido() {
  const [estado, setEstado] = useState<(typeof ESTADOS)[number]>("borrador");
  return (
    <div className="sp sp-pad">
      <label className="sp-field">
        Estado del aviso
        <select value={estado} onChange={(event) => setEstado(event.target.value as (typeof ESTADOS)[number])}>
          {ESTADOS.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <p className={`sp-state is-${estado}`} role="status">{estado}</p>
      <Muestra>En el portal el servidor valida el rol. Aquí solo cambia la etiqueta.</Muestra>
    </div>
  );
}

const PAGINAS = [
  ["Agenda Cultural Diciembre", "Convocatoria FREM 2026"],
  ["Autenticación de Correo Institucional", "Manual de Servicios"],
  ["Código de Ética", "Cuida tu Salud Física y Mental"],
];

export function Paginacion() {
  const [page, setPage] = useState(0);
  return (
    <div className="sp sp-pad">
      <Muestra>Listado de muestra con títulos del sitio.</Muestra>
      <ul className="sp-list">{PAGINAS[page].map((item) => <li key={item}>{item}</li>)}</ul>
      <div className="sp-controls">
        <button type="button" onClick={() => setPage((value) => value - 1)} disabled={page === 0}>Anterior</button>
        <p className="sp-num">Página {page + 1} de {PAGINAS.length}</p>
        <button type="button" onClick={() => setPage((value) => value + 1)} disabled={page === PAGINAS.length - 1}>Siguiente</button>
      </div>
    </div>
  );
}

export function Confirmacion() {
  const [open, setOpen] = useState(true);
  return (
    <div className="sp sp-pad">
      {open ? (
        <p className="sp-toast" role="status">
          El aviso quedó en borrador.
          <button type="button" onClick={() => setOpen(false)}>Cerrar</button>
        </p>
      ) : (
        <button className="sp-btn" type="button" onClick={() => setOpen(true)}>Mostrar confirmación</button>
      )}
    </div>
  );
}

export function SeccionVacia() {
  const [draft, setDraft] = useState(false);
  return (
    <div className="sp sp-pad">
      {draft ? <p className="sp-state is-borrador" role="status">Borrador creado en esta vista. No está publicado.</p> : (
        <>
          <h2 className="sp-title">Sin contenido publicado</h2>
          <p>Esta sección no entra al menú hasta que haya algo publicado.</p>
          <button className="sp-btn" type="button" onClick={() => setDraft(true)}>Crear borrador</button>
        </>
      )}
    </div>
  );
}

export function EsqueletoAvisos() {
  return (
    <div className="sp sp-pad" aria-busy="true">
      <p>Cargando avisos de muestra</p>
      <div className="sp-skel" aria-hidden="true">
        <span /><span /><span />
      </div>
    </div>
  );
}

export function FichaBiblioteca() {
  return (
    <div className="sp sp-pad">
      <article className="sp-note">
        <h2>Bibliotecas</h2>
        <p>Acervo, préstamo y salas de estudio.</p>
      </article>
    </div>
  );
}

const CARGOS = [
  "Consejera Técnica Propietaria Alumna",
  "Consejera Técnica Suplente Alumna",
  "Consejero Técnico Propietario Alumno",
  "Consejero Técnico Suplente Alumno",
];

export function Directorio() {
  return (
    <div className="sp sp-pad">
      <Muestra>Cargos del periodo que cita la página de alumnos. Nombres de ejemplo.</Muestra>
      <ul className="sp-dir">
        {CARGOS.map((cargo) => (
          <li key={cargo}>
            <strong>Nombre de ejemplo</strong>
            <span>{cargo}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TIPOS = [
  ["documento", "Documento"],
  ["pagina", "Sitio"],
  ["imagen", "Imagen"],
  ["red_social", "Video / red"],
] as const;

export function TipoEnlace({ tipo = "documento" }: { tipo?: string } = {}) {
  const [current, setCurrent] = useState(tipo);
  return (
    <div className="sp sp-pad">
      <div className="sp-chips" role="group" aria-label="Tipo de enlace">
        {TIPOS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={current === id} onClick={() => setCurrent(id)}>{label}</button>
        ))}
      </div>
      <p className="sp-muestra" role="status">tipo_enlace: {current}</p>
    </div>
  );
}

export function Periodo() {
  const [value, setValue] = useState("2026-2");
  return (
    <div className="sp sp-pad">
      <label className="sp-field">
        Periodo de muestra
        <select value={value} onChange={(event) => setValue(event.target.value)}>
          <option value="2026-1">2026-1</option>
          <option value="2026-2">2026-2</option>
        </select>
      </label>
      <p role="status">Periodo de muestra: {value}. No afirma cuál está vigente.</p>
    </div>
  );
}

export function Loader() {
  const [phase, setPhase] = useState<"idle" | "showing" | "leaving">("showing");
  const replay = () => {
    setPhase("showing");
    window.setTimeout(() => setPhase("leaving"), 1400);
    window.setTimeout(() => setPhase("idle"), 1900);
  };
  useEffect(() => {
    if (phase !== "showing") return;
    const t1 = window.setTimeout(() => setPhase("leaving"), 1800);
    const t2 = window.setTimeout(() => setPhase("idle"), 2300);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [phase]);
  return (
    <div className="sp sp-pad">
      <div className="sp-loader-box">
        {phase !== "idle" ? (
          <div className={`sp-loader${phase === "leaving" ? " is-leaving" : ""}`} aria-hidden="true">
            <div className="sp-loader-mark">
              <img src="/assets/logo-cch-sur-oro.png" alt="" />
              <p className="sp-loader-name">CCH SUR</p>
              <div className="sp-loader-rule" />
              <p className="sp-loader-line">COMUNIDAD QUE TRANSFORMA</p>
            </div>
          </div>
        ) : (
          <p className="sp-title">Portada</p>
        )}
      </div>
      <button className="sp-btn" type="button" onClick={replay}>Repetir carga</button>
    </div>
  );
}

const MEGAS = [
  { trigger: "Sección A", title: "Comunidad y bienestar", links: ["Orientación", "Bienestar estudiantil", "Actividades culturales"] },
  { trigger: "Sección B", title: "Vida académica", links: ["Asesorías", "Talleres", "Recursos de estudio"] },
  { trigger: "Alumnos", title: "Alumnos", links: ["Plataforma", "Control Escolar", "Becas", "Calendario Escolar"] },
];

export function MenuMega() {
  const [open, setOpen] = useState(0);
  const active = MEGAS[open];
  return (
    <div className="sp">
      <header className="sp-header">
        <a className="sp-brand" href="#inicio" onClick={stop}>
          <img src="/assets/logo-cch-sur-oro.png" alt="CCH Sur" />
        </a>
        <nav className="sp-nav" aria-label="Secciones del plantel">
          {MEGAS.map((mega, index) => (
            <button
              key={mega.trigger}
              className="sp-nav-btn"
              type="button"
              aria-expanded={open === index}
              onClick={() => setOpen(open === index ? -1 : index)}
            >
              {mega.trigger}
            </button>
          ))}
        </nav>
      </header>
      {open >= 0 ? (
        <div className="sp-mega">
          <img src="/assets/campus-cch-sur.jpg" alt="" />
          <div>
            <h2>{active.title}</h2>
            <Who>Ver más</Who>
          </div>
          <ul>
            {active.links.map((link) => (
              <li key={link}><a href="#seccion" onClick={stop}>{link}</a></li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function BuscadorSitio() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  return (
    <div className="sp">
      <header className="sp-header sp-header-search">
        <span className="sp-brand">
          <img src="/assets/logo-cch-sur-oro.png" alt="CCH Sur" />
        </span>
        <button
          className="sp-search-split"
          type="button"
          aria-expanded={open}
          aria-controls="buscar-sitio"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sp-search-label">Buscar</span>
          <span className="sp-search-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="6" /><path d="M16 16l5 5" />
            </svg>
          </span>
        </button>
      </header>
      {open ? (
        <form
          className="sp-search-panel"
          role="search"
          id="buscar-sitio"
          onSubmit={(event) => { event.preventDefault(); setNote("En la muestra no se envió la búsqueda."); }}
        >
          <input type="search" name="q" aria-label="Buscar" placeholder="Buscar en el sitio…" />
          <button className="go" type="submit" aria-label="Buscar">→</button>
        </form>
      ) : null}
      {note ? <p className="sp-note-line" role="status">{note}</p> : null}
    </div>
  );
}

export function HeroVideo() {
  return (
    <div className="sp">
      <section className="sp-hero">
        <video
          className="sp-hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/hero-fi-poster.jpg"
          aria-hidden="true"
        >
          <source src="/assets/hero-fi.mp4" type="video/mp4" />
        </video>
        <div className="sp-hero-copy">
          <p className="sp-kicker">Colegio de Ciencias y Humanidades</p>
          <h2>CCH Sur, <span className="sp-mark">comunidad</span> que transforma</h2>
          <p>Un espacio para aprender, crear y participar. Consulta avisos, trámites y la vida del plantel en un solo lugar.</p>
          <Who>Ver avisos</Who>
        </div>
      </section>
      <p className="sp-muestra">Video de fondo de index2. Si se reducen las animaciones, queda el poster fijo.</p>
    </div>
  );
}

export function Banda() {
  return (
    <div className="sp sp-pad">
      <section className="sp-band" id="correo">
        <div className="sp-band-copy">
          <h2 className="sp-title">Recursos para tu día a día</h2>
          <p>Consulta guías, trámites y materiales de apoyo en un solo lugar.</p>
          <Who>Ir al recurso</Who>
        </div>
        <div className="sp-band-media">
          <img src="/assets/campus-cch-sur.jpg" alt="Edificio del plantel con murales iluminados al atardecer" />
          <img src="/assets/hero-fi-poster.jpg" alt="" />
        </div>
      </section>
    </div>
  );
}

const AUDIENCIA = [
  ["sp-clip", "Soy alumno", "Servicios escolares, bienestar y recursos del plantel."],
  ["sp-clip sp-clip-paper", "Soy aspirante", "Requisitos, fechas y todo sobre el ingreso."],
  ["sp-clip sp-clip-deep", "Soy familia", "Acompañamiento y servicios para las familias."],
  ["sp-clip sp-clip-slate", "Soy personal", "Herramientas y recursos para la labor docente."],
];

export function AudienciaFija() {
  const [progress, setProgress] = useState(0);
  return (
    <div className="sp sp-pad">
      <p className="sp-muestra">Baja dentro de la caja: el título se fija y los accesos se desplazan.</p>
      <div
        className="sp-pinbox"
        onScroll={(event) => {
          const el = event.currentTarget;
          const max = el.scrollHeight - el.clientHeight;
          setProgress(max > 0 ? el.scrollTop / max : 0);
        }}
      >
        <div className="sp-pin-tall">
          <div className="sp-pin-sticky">
            <h2 className="sp-title">¿Qué buscas hoy?</h2>
            <div className="sp-pin-track" style={{ transform: `translateX(${-progress * 55}%)` }}>
              {AUDIENCIA.map(([kind, title, text]) => (
                <a key={title} className={kind} href="#seccion" onClick={stop}>
                  <strong>{title}</strong><span>{text}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Revelado() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<Set<number>>(new Set());
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible((prev) => new Set(prev).add(Number((entry.target as HTMLElement).dataset.index)));
        }
      }),
      { root: box, threshold: 0.4 },
    );
    box.querySelectorAll("[data-index]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="sp sp-pad">
      <p className="sp-muestra">Baja dentro de la caja: cada tarjeta aparece al entrar.</p>
      <div className="sp-reveal-box" ref={boxRef}>
        {["Sección uno", "Sección dos", "Sección tres", "Sección cuatro", "Sección cinco", "Sección seis"].map((title, index) => (
          <div key={title} data-index={index} className={`sp-reveal-item${visible.has(index) ? " is-visible" : ""}`}>
            <strong>{title}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

// ponytail: la estación es un documento HTML autónomo; la ficha solo lo registra, no se inventa un widget.
export function Estacion() {
  return (
    <div className="sp sp-pad">
      <article className="sp-note">
        <h2>Estación meteorológica CCH Sur</h2>
        <p>Documento independiente que vive en la carpeta de portada, fuera del portal. No se importa como componente: se publica tal cual.</p>
        <Muestra>Archivo: cch-sur-portada/1_Estacion-Meteorologica-CCH-Sur_v2.html</Muestra>
      </article>
    </div>
  );
}

export const PREVIEWS: Record<string, () => ReactElement> = {
  encabezado: Encabezado,
  hero: Hero,
  accesos: Accesos,
  "tarjeta-tema": TarjetaTema,
  "tarjeta-aviso": TarjetaAviso,
  carril: Carril,
  recorrido: Recorrido,
  pie: Pie,
  "hero-interior": HeroInterior,
  migas: Migas,
  servicios: Servicios,
  nota: Nota,
  "ficha-persona": FichaPersona,
  "banner-aviso": BannerAviso,
  convocatoria: Convocatoria,
  "lista-enlaces": ListaEnlaces,
  boton: Boton,
  acceso: Acceso,
  "franja-urgente": FranjaUrgente,
  calendario: CalendarioMes,
  horario: HorarioSemana,
  "ficha-materia": FichaMateria,
  "pasos-tramite": PasosTramite,
  requisitos: Requisitos,
  documento: FilaDocumento,
  buscador: BuscadorTramites,
  preguntas: Preguntas,
  ventanilla: Ventanilla,
  "chips-area": ChipsArea,
  "alerta-plantel": AlertaPlantel,
  "marco-medio": MarcoMedio,
  contacto: ContactoSeccion,
  indice: IndicePlantel,
  "tabla-cursos": TablaCursos,
  actividad: ActividadCultural,
  avance: AvanceTramite,
  filtro: FiltroConvocatorias,
  "estado-contenido": EstadoContenido,
  paginacion: Paginacion,
  confirmacion: Confirmacion,
  "seccion-vacia": SeccionVacia,
  esqueleto: EsqueletoAvisos,
  biblioteca: FichaBiblioteca,
  directorio: Directorio,
  "tipo-enlace": TipoEnlace,
  periodo: Periodo,
  loader: Loader,
  "menu-mega": MenuMega,
  "buscador-sitio": BuscadorSitio,
  "hero-video": HeroVideo,
  banda: Banda,
  "audiencia-fija": AudienciaFija,
  revelado: Revelado,
  estacion: Estacion,
};
