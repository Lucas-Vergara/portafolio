import type { DatosProyecto } from "@lucas-vergara/estilos/sitio";

/** Captura en public/capturas (relativa, para que sirva en GitHub Pages). */
const captura = (id: string) => `${import.meta.env.BASE_URL}capturas/${id}.jpg`;

export const CORREO = "lucasvergara1@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/lucas-vergara-78a8891b5";
export const GITHUB = "https://github.com/Lucas-Vergara";

/** Trabajos con contrato, del más reciente al más antiguo. */
export const EXPERIENCIA: DatosProyecto[] = [
  {
    titulo: "Global Campus",
    descripcion:
      "Sistema de gestión académica usado por 6 instituciones de educación superior, entre ellas la PDI. Diseñé el proceso de admisión dinámico: cada institución arma su flujo con pasos de datos, pagos, documentos, entrevistas y pruebas, sin código propio por cliente. Lideré la integración del portal de pagos de la Universidad de Aysén.",
    cliente: "Ozmo Global Services",
    rol: "Desarrollador fullstack",
    anio: "2024 – hoy",
    etiquetas: ["NestJS", "Next.js", "OracleDB", "PostgreSQL"],
    url: "https://www.ozmoit.com/global-campus/",
    medio: { url: "ozmoit.com/global-campus", src: captura("ozmo"), alt: "Página de Global Campus en el sitio de Ozmo" },
  },
  {
    titulo: "Portal de inversiones",
    descripcion:
      "El portal donde los clientes de la corredora siguen sus transacciones y su patrimonio, y los agentes revisan las finanzas de su cartera. Partimos de un software comprado y lo convertimos en un producto propio. Hice la validación de transacciones y la aceptación y el rechazo de operaciones.",
    cliente: "FYNSA",
    rol: "Ingeniero de software",
    anio: "2023 – 2024",
    etiquetas: ["React", "Laravel", "Finanzas"],
    url: "https://www.fynsa.com/",
    medio: { url: "fynsa.com", src: captura("fynsa"), alt: "Portada del sitio de FYNSA" },
  },
  {
    titulo: "Gestión patrimonial",
    descripcion:
      "Wealthtech que ordena en un solo lugar las inversiones, fondos y bienes de sus clientes a partir de sus cartolas. Trabajé en la visualización de los datos financieros, los informes personalizados y la integración con instituciones financieras.",
    cliente: "Valuelist",
    rol: "Desarrollador full stack",
    anio: "2022",
    etiquetas: ["Fintech", "Visualización de datos", "Integraciones"],
    url: "https://www.valuelist.cl/",
    medio: { url: "valuelist.cl", src: captura("valuelist"), alt: "Portada del sitio de Valuelist" },
  },
  {
    titulo: "Factoring en línea",
    descripcion:
      "Plataforma para que las pymes adelanten el pago de sus facturas. Hice backend y frontend: análisis de riesgo, reglas y fórmulas de pago, metas para ejecutivos, la integración con Sinacofi, la lectura automática de datos del SII y la adaptación para la franquicia de Perú.",
    cliente: "Chita",
    rol: "Ingeniero de software",
    anio: "2021 – 2022",
    etiquetas: ["Factoring", "Sinacofi", "SII", "Scraping"],
    url: "https://chita.cl/",
    medio: { url: "chita.cl", src: captura("chita"), alt: "Portada del sitio de Chita" },
  },
];

/** Proyectos freelance para clientes. `maqueta` se completa en main.tsx para los paneles privados. */
export const CLIENTES: DatosProyecto[] = [
  {
    titulo: "Monitor de precios",
    descripcion:
      "Recolecta cada día el precio, la venta en línea y el stock de materiales de construcción en Sodimac y Construmart, por comuna y por tienda. Un panel privado muestra la evolución por región, compara productos, responde preguntas con un chat con IA y descarga los datos.",
    cliente: "Etex Chile",
    rol: "Diseño y desarrollo",
    anio: "2023 – hoy",
    etiquetas: ["Node.js", "Cloud Run", "BigQuery", "Firestore", "React"],
    medio: { url: "monitor de precios · panel privado", alt: "Maqueta del monitor de precios con datos de ejemplo" },
  },
  {
    titulo: "Calculadora Cedral",
    descripcion:
      "Calcula cuántas tablas de Cedral Siding, perfiles y accesorios necesita una fachada, con las fórmulas de Etex, en cuatro pasos. Va dentro del sitio de la marca.",
    cliente: "Etex · Cedral",
    rol: "Diseño y desarrollo",
    anio: "2026",
    etiquetas: ["Next.js", "Tailwind", "Firebase"],
    url: "https://calculadora-cedral.web.app/",
    medio: { url: "calculadora-cedral.web.app", src: captura("cedral"), alt: "Calculadora de materiales Cedral" },
  },
  {
    titulo: "Reglamentación térmica",
    descripcion:
      "Muestra la aislación mínima que exige la nueva reglamentación térmica en cada comuna de Chile. La construí a partir de las planillas técnicas del cliente, que hoy la mantiene.",
    cliente: "Etex · Gyplac",
    rol: "Desarrollo",
    anio: "2026",
    etiquetas: ["Next.js", "Tailwind", "Firebase"],
    url: "https://calculadora-gyplac.web.app/",
    medio: { url: "calculadora-gyplac.web.app", src: captura("gyplac"), alt: "Herramienta de cálculo de reglamentación térmica" },
  },
  {
    titulo: "Gestión de planta",
    descripcion:
      "La herramienta de la planta de reciclaje de Talcahuano: se sube el informe de pesajes de la romana y salen el resumen, los clientes, los retiros en locales de supermercados, el balance de materiales y los camiones.",
    cliente: "Reinsa · Reciclados Industriales",
    rol: "Diseño y desarrollo",
    anio: "2026",
    etiquetas: ["React", "Firestore", "Python", "IA"],
    medio: { url: "gestión de planta · panel privado", alt: "Maqueta de la gestión de planta con datos de ejemplo" },
  },
  {
    titulo: "Franservice",
    descripcion:
      "Sitio del estudio de una diseñadora: ella lo diseñó y yo lo programé, con un editor visual para mover bloques, editar los textos en dos idiomas y publicar sin escribir código.",
    cliente: "Franservice",
    rol: "Desarrollo",
    anio: "2026",
    etiquetas: ["Next.js", "Cloudflare Workers", "Firestore"],
    url: "https://franservice.cl/",
    medio: { url: "franservice.cl", src: captura("franservice"), alt: "Portada del sitio de Franservice" },
  },
  {
    titulo: "Laboratorio biomecánico",
    descripcion:
      "Simulador para enseñar halterofilia en la Universidad de Los Lagos. El primer módulo es el press de banca: dinámica inversa con masas segmentarias reales y músculos que se encienden según la carga.",
    cliente: "Universidad de Los Lagos",
    rol: "Desarrollo",
    anio: "2026",
    etiquetas: ["React", "TypeScript", "Física"],
    url: "https://axis-biomecanica.web.app/",
    medio: { url: "axis-biomecanica.web.app", src: captura("axis"), alt: "Simulador de press de banca" },
  },
  {
    titulo: "Human Development Lab",
    descripcion:
      "Sitio del laboratorio de la Universidad de los Andes, con noticias, eventos y artículos que el equipo publica por su cuenta.",
    cliente: "Universidad de los Andes",
    rol: "Desarrollo",
    anio: "2024",
    etiquetas: ["Jekyll", "Netlify"],
    url: "https://hdl.uandes.cl/",
    medio: { url: "hdl.uandes.cl", src: captura("hdl"), alt: "Portada del sitio del Human Development Lab" },
  },
];

export interface Herramienta {
  titulo: string;
  descripcion: string;
  etiquetas: string[];
  captura: string;
  url?: string;
  /** Dirección que se muestra en la barra del marco. */
  direccion: string;
}

/** Herramientas propias: solo las más grandes. */
export const HERRAMIENTAS: Herramienta[] = [
  {
    titulo: "Panel de proyectos",
    descripcion:
      "Dónde vive cada uno de mis proyectos, qué servicios usa y cuánto cuesta, armado solo cada mañana desde GitHub. Suma una cola de tareas para agentes de IA y guiones para diseñar en Figma.",
    etiquetas: ["React", "GitHub Actions", "Firebase", "Agentes de IA"],
    captura: captura("panel"),
    direccion: "panel de proyectos",
  },
  {
    titulo: "Biblioteca de estilos",
    descripcion:
      "Los tokens, las líneas visuales y los componentes React que comparten todas mis apps, versionados por etiqueta. Este sitio está hecho con ella.",
    etiquetas: ["CSS", "React", "Three.js"],
    captura: captura("estilos"),
    url: "https://lucas-vergara.github.io/estilos/",
    direccion: "lucas-vergara.github.io/estilos",
  },
  {
    titulo: "Política en datos",
    descripcion:
      "El gasto del Estado, los sueldos públicos y las tendencias, de lo macro a lo micro, con datos de DIPRES, Presidencia y el Congreso.",
    etiquetas: ["React", "Python", "Datos abiertos"],
    captura: captura("politico"),
    direccion: "política en datos",
  },
  {
    titulo: "Cartelera Conce",
    descripcion:
      "Todas las funciones de cine del Gran Concepción en una página: cadenas, salas independientes y cineclubes que solo publican en Instagram. Se actualiza sola cada día, sin costo.",
    etiquetas: ["React", "Scraping", "GitHub Pages"],
    captura: captura("cartelera"),
    url: "https://lucas-vergara.github.io/cartelera-conce/",
    direccion: "lucas-vergara.github.io/cartelera-conce",
  },
  {
    titulo: "Bitácora",
    descripcion:
      "Ejercicios entre sesiones de terapia para pacientes y su psicóloga, con cifrado de extremo a extremo: ni el servidor puede leer lo que se escribe.",
    etiquetas: ["React", "Firebase", "Cifrado"],
    captura: captura("bitacora"),
    url: "https://bitacora-lv.web.app/",
    direccion: "bitacora-lv.web.app",
  },
  {
    titulo: "Hábitos",
    descripcion:
      "Tocar una luz cuando cumples algo del día. Funciona en el teléfono y en una pantalla táctil con ESP32 en la sala, y sigue andando sin conexión.",
    etiquetas: ["React", "Postgres", "ESP32"],
    captura: captura("habitos"),
    direccion: "hábitos",
  },
];

export const TECNOLOGIAS = [
  "TypeScript", "React", "Next.js", "NestJS", "Node.js", "Laravel", "Ruby on Rails",
  "PostgreSQL", "OracleDB", "MongoDB", "Firestore", "BigQuery", "Cloud Run", "Cloudflare", "Puppeteer", "Three.js",
];
