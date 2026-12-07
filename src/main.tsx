import { StrictMode, Suspense, lazy, useEffect, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import {
  Avatar, Entrada, MarcoNavegador, NavPildora, Palabras, Proyecto, Telon,
  iniciarInteracciones, iniciarMovimiento, irCon, useSeccionActiva, type DatosProyecto,
} from "@lucas-vergara/estilos/sitio";
import "@lucas-vergara/estilos/tokens.css";
import "@lucas-vergara/estilos/lineas/sitio.css";
import "@lucas-vergara/estilos/lineas/3d.css";
import "./estilos.css";
import { CLIENTES, CORREO, EXPERIENCIA, GITHUB, HERRAMIENTAS, LINKEDIN, TECNOLOGIAS, type Herramienta } from "./datos";
import { MaquetaMonitor, MaquetaPlanta } from "./maquetas";

const ENLACES = [
  { id: "inicio", texto: "Inicio" },
  { id: "experiencia", texto: "Experiencia" },
  { id: "clientes", texto: "Clientes" },
  { id: "herramientas", texto: "Herramientas" },
  { id: "contacto", texto: "Contacto" },
];

// Los paneles privados de clientes se muestran con una maqueta en vez de una captura.
const MAQUETAS: Record<string, React.ReactNode> = {
  "Monitor de precios": <MaquetaMonitor />,
  "Gestión de planta": <MaquetaPlanta />,
};
const clientes: DatosProyecto[] = CLIENTES.map((p) =>
  MAQUETAS[p.titulo] ? { ...p, medio: { ...p.medio, maqueta: MAQUETAS[p.titulo] } } : p,
);

const Escena = lazy(() => import("./escena"));

const dos = (n: number) => String(n).padStart(2, "0");

function Hero() {
  const cifras: [string, string][] = [
    ["7+", "años construyendo software"],
    [String(EXPERIENCIA.length), "empresas con contrato"],
    [String(CLIENTES.length), "proyectos freelance"],
    ["6", "instituciones usan Global Campus"],
  ];
  return (
    <section className="s-hero hero" id="inicio">
      <div className="s-ancho td-dueto hero-dueto">
        <div className="s-hero-texto">
          <span className="s-estado" data-reveal="">Concepción, Chile · presencial o remoto</span>
          <div className="hero-quien" data-reveal="" style={{ "--delay": "80ms" } as CSSProperties}>
            <Avatar src={`${import.meta.env.BASE_URL}foto.jpg`} alt="Lucas Vergara" tamano={84} saludo="Hola" />
            <h1 className="s-display s-nombre"><span>Lucas </span><span>Vergara</span></h1>
          </div>
          <Palabras
            modo="stagger"
            como="p"
            className="s-subtitulo"
            texto="Ingeniero de software fullstack. Construyo productos para educación, finanzas y construcción, desde la conversación con el negocio hasta el *despliegue*."
          />
          <div className="s-hero-acciones" data-reveal="" style={{ "--delay": "300ms" } as CSSProperties}>
            <a className="s-boton" href="#experiencia" data-magnetico="0.25">Ver mis trabajos <span className="s-flecha" aria-hidden="true">→</span></a>
            <a className="s-boton-borde" href={`mailto:${CORREO}`} data-magnetico="0.25">Escribirme</a>
          </div>
        </div>
        <div className="td-escenario hero-escena" style={{ "--td-proporcion": "1" } as CSSProperties} data-reveal="escala">
          <Suspense fallback={null}><Escena /></Suspense>
        </div>
      </div>
      <div className="s-ancho">
        <dl className="cifras" data-reveal="" style={{ "--delay": "420ms" } as CSSProperties}>
          {cifras.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

function Seccion({ id, etiqueta, titulo, nota, cantidad, children }: {
  id: string; etiqueta: string; titulo: string; nota: string; cantidad: number; children: React.ReactNode;
}) {
  return (
    <section className="s-seccion" id={id}>
      <div className="s-ancho">
        <div className="s-seccion-cabecera">
          <div>
            <span className="s-etiqueta">{etiqueta}</span>
            <h2 className="s-titulo" data-reveal="">{titulo}<span className="s-contador">{dos(cantidad)}</span></h2>
          </div>
          <p className="s-nota-lateral" data-reveal="">{nota}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

function TarjetaHerramienta({ h, indice }: { h: Herramienta; indice: number }) {
  return (
    <article className="herramienta" data-reveal="" style={{ "--delay": `${(indice % 2) * 90}ms` } as CSSProperties}>
      <MarcoNavegador url={h.direccion} src={h.captura} alt={h.titulo} proporcion="16 / 10" />
      <div className="herramienta-texto">
        <span className="s-indice">{dos(indice + 1)}</span>
        <h3 className="s-subtitulo">{h.titulo}</h3>
        <p className="s-texto">{h.descripcion}</p>
        <div className="s-chips">{h.etiquetas.map((e) => <span className="s-chip" key={e}>{e}</span>)}</div>
        {h.url && (
          <a className="s-enlace" href={h.url} target="_blank" rel="noopener">
            Abrir {h.titulo} <span className="s-flecha" aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </article>
  );
}

function Portafolio() {
  const activo = useSeccionActiva(ENLACES.map((e) => e.id));

  useEffect(() => {
    const parar = [iniciarMovimiento(), iniciarInteracciones()];
    return () => parar.forEach((f) => f());
  }, []);

  const ir = (id: string, texto: string) => irCon(texto, () => {
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  });

  return (
    <>
      <Entrada />
      <Telon />
      <div className="s-progreso" data-progreso-scroll="" aria-hidden="true" />

      <header className="s-cabecera" data-ocultable="">
        <a className="s-marca" href="#inicio" onClick={(e) => { e.preventDefault(); ir("inicio", "Inicio"); }}>
          <span className="marca-punto" aria-hidden="true" />Lucas Vergara
        </a>
        <NavPildora enlaces={ENLACES} activo={activo} onIr={(e) => ir(e.id, e.texto)} />
        <div className="s-cabecera-acciones">
          <a className="s-boton-borde boton-chico" href={`mailto:${CORREO}`}>Escribirme</a>
        </div>
      </header>

      <main>
        <Hero />

        <Seccion id="experiencia" etiqueta="Trabajos con contrato" titulo="Experiencia" cantidad={EXPERIENCIA.length}
          nota="Empresas donde trabajé como parte del equipo, del producto más reciente al más antiguo. Las capturas son de sus sitios públicos.">
          <div className="s-proyectos">
            {EXPERIENCIA.map((p, i) => <Proyecto key={p.titulo} p={p} indice={i + 1} />)}
          </div>
        </Seccion>

        <Seccion id="clientes" etiqueta="Freelance" titulo="Clientes" cantidad={clientes.length}
          nota="Proyectos que diseñé y construí para clientes, casi todos en uso hoy. Los paneles privados se muestran con datos de ejemplo.">
          <div className="s-proyectos">
            {clientes.map((p, i) => <Proyecto key={p.titulo} p={p} indice={i + 1} />)}
          </div>
        </Seccion>

        <Seccion id="herramientas" etiqueta="Herramientas que construí" titulo="Herramientas" cantidad={HERRAMIENTAS.length}
          nota="Lo que uso todos los días, para mi trabajo y para otros: datos públicos, salud, hábitos y el sistema con que diseño mis apps.">
          <div className="herramientas">
            {HERRAMIENTAS.map((h, i) => <TarjetaHerramienta key={h.titulo} h={h} indice={i} />)}
          </div>
        </Seccion>

        <section className="s-seccion stack" aria-labelledby="titulo-stack">
          <div className="s-ancho stack-fila">
            <div>
              <span className="s-etiqueta">Con qué trabajo</span>
              <h2 className="s-titulo" id="titulo-stack" data-reveal="">Tecnologías</h2>
            </div>
            <div className="s-chips stack-chips" data-reveal="">
              {TECNOLOGIAS.map((t) => <span className="s-chip" key={t}>{t}</span>)}
            </div>
          </div>
        </section>

        <section className="sitio s-oscuro s-seccion contacto" id="contacto">
          <div className="s-ancho s-pila">
            <span className="s-etiqueta">Contacto</span>
            <h2 className="s-display contacto-titulo" data-reveal="">¿Conversamos?</h2>
            <p className="s-lead" data-reveal="">Si tienes un producto que construir o un equipo que necesita a alguien más, escríbeme.</p>
            <div className="s-hero-acciones" data-reveal="">
              <a className="s-boton" href={`mailto:${CORREO}`} data-magnetico="0.2">Escribir a {CORREO} <span className="s-flecha" aria-hidden="true">→</span></a>
              <a className="s-boton-borde" href={LINKEDIN} target="_blank" rel="noopener">Ver mi LinkedIn</a>
              <a className="s-boton-borde" href={GITHUB} target="_blank" rel="noopener">Ver mi GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="s-pie">
        <div className="s-wordmark" data-px="0.06">Lucas Vergara</div>
        <div className="s-pie-fila">
          <span>© {new Date().getFullYear()} Lucas Vergara</span>
          <a href="https://lucas-vergara.github.io/estilos/" target="_blank" rel="noopener">Hecho con mi biblioteca de estilos</a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Portafolio /></StrictMode>);
