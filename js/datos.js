/* =============================================================
   DATOS.JS
   Todo el contenido del portafolio, separado de la lógica.
   Son objetos y arreglos: para cambiar un texto o agregar un
   proyecto no hace falta tocar el HTML.
   ============================================================= */

"use strict";

const PERFIL = {
  nombre: "Rudy Gomez Bellido",
  correo: "rudygb2030@gmail.com",
  zonaHoraria: "America/Lima",
  latitud: -13.16,
  longitud: -74.22,
};

const REDES = [
  { nombre: "GitHub", url: "https://github.com/rudy-gomez" },
  { nombre: "LinkedIn", url: "https://www.linkedin.com/in/rudy-gomezbellido/" },
  { nombre: "WhatsApp", url: "https://wa.me/51949241962" },
];

/* -------------------------------------------------------------
   ESCRITORIO: dónde está cada objeto sobre la mesa.
   Hay dos composiciones: horizontal (computadora) y vertical
   (celular). x, y, w, h en píxeles del diseño; r = giro en grados.
   ------------------------------------------------------------- */
const ESCRITORIO = {
  horizontal: {
    ancho: 1600,
    alto: 900,
    credencial: { anclas: [[214, -30], [372, -30]], escala: 0.8, xReposo: 292, largo: 230 },
    objetos: {
      libreta: { x: 578, y: 170, w: 330, h: 348, r: 0 },
      "nota-1": { x: 1112, y: 196, w: 154, h: 142, r: -3 },
      "nota-2": { x: 1292, y: 192, w: 154, h: 142, r: 4 },
      "nota-3": { x: 1110, y: 352, w: 154, h: 142, r: -2 },
      "nota-4": { x: 1296, y: 356, w: 154, h: 142, r: -4 },
      "carpeta-1": { x: 440, y: 624, w: 232, h: 340, r: -4 },
      "carpeta-2": { x: 660, y: 598, w: 236, h: 340, r: 0 },
      "carpeta-3": { x: 890, y: 618, w: 222, h: 340, r: 6 },
      telefono: { x: 1196, y: 540, w: 218, h: 342, r: 6 },
    },
  },
  vertical: {
    ancho: 600,
    alto: 1250,
    credencial: { anclas: [[112, -30], [232, -30]], escala: 0.6, xReposo: 172, largo: 230 },
    objetos: {
      libreta: { x: 330, y: 238, w: 232, h: 246, r: 3 },
      "nota-1": { x: 36, y: 612, w: 128, h: 118, r: -4 },
      "nota-2": { x: 182, y: 604, w: 128, h: 118, r: 3 },
      "nota-3": { x: 40, y: 748, w: 128, h: 118, r: -2 },
      "nota-4": { x: 186, y: 744, w: 128, h: 118, r: 4 },
      telefono: { x: 376, y: 596, w: 176, h: 276, r: 6 },
      "carpeta-1": { x: 24, y: 934, w: 196, h: 300, r: -5 },
      "carpeta-2": { x: 204, y: 910, w: 196, h: 300, r: 0 },
      "carpeta-3": { x: 384, y: 930, w: 192, h: 300, r: 6 },
    },
  },
};

/* ---------- Libreta: Formación ---------- */
const FORMACION = [
  { fecha: "2023 — hoy", titulo: "Ingeniería de Sistemas", lugar: "Universidad Nacional de San Cristóbal de Huamanga", detalle: "8.º ciclo. Décimo superior por rendimiento académico.", actual: true },
  { fecha: "2025", titulo: "Beca Permanencia", lugar: "PRONABEC", detalle: "Por mérito académico." },
  { fecha: "2027", titulo: "Egreso estimado", lugar: "Bachiller en Ingeniería de Sistemas", detalle: "" },
];

const CURSOS = [
  { curso: "AI Fundamentals", institucion: "IBM SkillsBuild", periodo: "2026" },
  { curso: "Desarrollo de Software (JavaScript, Node.js, Java)", institucion: "Alura LATAM", periodo: "2025" },
];

/* ---------- Libreta: Experiencia ---------- */
const EXPERIENCIA = [
  {
    periodo: "Jun – Oct 2026",
    rol: "Practicante de desarrollo de software",
    organizacion: "Oficina de Tecnologías de la Información · UNSCH",
    detalle: [
      "Trabajé en SIGAD, el sistema de gestión de la universidad, en el módulo de insumos químicos de laboratorios.",
      "Propuse un flujo para compartir insumos entre laboratorios e implementé roles, permisos y control de acceso.",
    ],
  },
  {
    periodo: "2026",
    rol: "Desarrollador y líder del proyecto",
    organizacion: "SubeYA · startup de movilidad, Ayacucho",
    detalle: [
      "Procesé una red peatonal de más de 80 000 nodos con Python y PostgreSQL/PostGIS para calcular rutas.",
      "Hice los paneles en Next.js y trabajé en el despliegue a producción.",
    ],
  },
  {
    periodo: "2025 – 2026",
    rol: "Desarrollador backend",
    organizacion: "UniLab · matrícula de laboratorios, EPIS – UNSCH",
    detalle: [
      "Backend con Node.js y PostgreSQL, con transacciones para que no se pierdan cupos cuando muchos se inscriben a la vez.",
    ],
  },
  {
    periodo: "2025",
    rol: "Ponente",
    organizacion: "COSEIN 2025 · UNICA, Ica",
    detalle: [
      "Presenté un trabajo sobre detección de epilepsia infantil con señales EEG y deep learning, hecho en Python.",
    ],
  },
];

/* ---------- Notas: Habilidades (nivel 1 a 5, autoevaluación: ajústalo) ---------- */
const HABILIDADES = [
  {
    grupo: "Datos",
    items: [
      { nombre: "Python", nivel: 3, descripcion: "Procesamiento de datos y scripts; lo usé para la red de rutas de SubeYA y en la investigación con EEG." },
      { nombre: "SQL y PostgreSQL", nivel: 3, descripcion: "Modelado, consultas, transacciones y PostGIS para datos geográficos." },
      { nombre: "Power BI y Excel", nivel: 3, descripcion: "Tablas, gráficos y reportes." },
    ],
  },
  {
    grupo: "Desarrollo",
    items: [
      { nombre: "JavaScript y TypeScript", nivel: 3, descripcion: "La base de casi todo lo que hago en web." },
      { nombre: "Next.js", nivel: 3, descripcion: "Paneles y páginas de SubeYA y Glasé." },
      { nombre: "Node.js y Express", nivel: 3, descripcion: "APIs REST, autenticación con JWT y roles." },
      { nombre: "HTML y CSS", nivel: 4, descripcion: "Este portafolio está hecho a mano, sin librerías." },
    ],
  },
  {
    grupo: "Herramientas",
    items: [
      { nombre: "Git y GitHub", nivel: 3, descripcion: "Control de versiones y trabajo en equipo." },
      { nombre: "Docker", nivel: 2, descripcion: "Contenedores para levantar servicios y bases de datos." },
      { nombre: "Postman", nivel: 3, descripcion: "Pruebas de APIs." },
    ],
  },
];

/* ---------- Carpetas: Proyectos ---------- */
const PROYECTOS = [
  {
    titulo: "SubeYA",
    tipo: "App de movilidad",
    anio: "2026",
    stack: ["Python", "PostgreSQL", "PostGIS", "Next.js", "TypeScript"],
    rol: "Desarrollador y líder del proyecto",
    estado: "En producción",
    resumen: "Plataforma de movilidad y lugares para Ayacucho: negocios, sitios de interés y rutas en un solo lugar.",
    problema: "La información de lugares, negocios y cómo llegar a ellos en Ayacucho estaba repartida en distintos sitios.",
    solucion: "Una app que junta todo eso. Procesé la red peatonal de la ciudad (más de 80 000 nodos) con Python y PostgreSQL/PostGIS para calcular rutas, e hice paneles en Next.js para que negocios y administradores suban y revisen lugares.",
    aprendizajes: [
      "Trabajar con datos geográficos en PostGIS.",
      "Limpiar y procesar una red grande antes de usarla.",
      "Desplegar y mantener algo que usan personas reales.",
    ],
    capturas: [{ src: "assets/img/proyectos/proyecto-subeya.jpg", alt: "Página principal de SubeYA" }],
    enlaces: [{ texto: "subeya.site", url: "https://www.subeya.site/" }],
  },
  {
    titulo: "Glasé",
    tipo: "Sistema web",
    anio: "2026",
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "Azure"],
    rol: "Desarrollador",
    estado: "En línea",
    resumen: "Sistema para pastelerías con varias sucursales: personal, inventario por lotes, ventas, caja y reportes.",
    problema: "Una pastelería con varias sucursales necesita controlar personal, inventario, ventas y caja de cada local sin mezclar la información.",
    solucion: "Una plataforma web donde cada negocio ve solo sus datos, con inventario por lotes, ventas, caja y reportes por sucursal.",
    aprendizajes: [
      "Separar los datos de cada negocio dentro del mismo sistema.",
      "Modelar el inventario por lotes.",
      "Desplegar en Azure.",
    ],
    capturas: [{ src: "assets/img/proyectos/proyecto-glase.jpg", alt: "Pantalla de inicio de Glasé para una tienda" }],
    enlaces: [{ texto: "glase.app", url: "https://glase.app/" }],
  },
  {
    titulo: "SIGAD · Gestión de Laboratorios",
    tipo: "Sistema institucional",
    anio: "2026",
    stack: [],
    rol: "Practicante de desarrollo · OTI – UNSCH",
    estado: "Uso interno",
    resumen: "Módulo de Gestión de Laboratorios de SIGAD, el sistema integrado de gestión institucional de la UNSCH.",
    problema: "Los insumos químicos de los laboratorios se gestionaban por separado, sin una vista común de lo que había disponible en cada uno.",
    solucion: "Un inventario de insumos por lote, con ubicación, stock y fechas de vencimiento por laboratorio. Propuse un flujo para compartir insumos entre laboratorios e implementé roles, permisos y control de acceso.",
    aprendizajes: [
      "Levantar requerimientos con el equipo de TI de la universidad.",
      "Diseñar permisos por rol.",
      "Probar y corregir errores en un sistema que ya está en uso.",
    ],
    capturas: [{ src: "assets/img/proyectos/proyecto-sigad.jpg", alt: "Inventario de insumos del módulo de Gestión de Laboratorios de SIGAD" }],
    enlaces: [],
  },
];
