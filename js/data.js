/* ==========================================================
   AQUÍ EDITAS TODO. La web se arma sola a partir de estos datos.
   Para añadir un proyecto: copia un bloque { ... }, pégalo
   al inicio de la lista, cambia los textos y listo.
   ========================================================== */

const PROFILE = {
  name: "Luis Ángel García Chipana",
  shortName: "Luis Ángel García",
  kicker: "LUIS ÁNGEL GARCÍA · PRÁCTICAS EN ESTUDIO NEXO (2025)", // texto pequeño sobre el título
  title: "Desarrollador Full Stack",
  intro:
    "Construyo aplicaciones web completas de principio a fin: interfaces claras en el navegador, APIs bien estructuradas y bases de datos listas para producción.",
  photo:
    "https://lh3.googleusercontent.com/aida/ALJJyrCK-FaMU8WCbXN32eUUV5axovGwlhHq0pStqhJJXJN-0PUmYC_alvFC_AxD-Y7BYSSxU4JU6QgkMvlYrJ9L8E9ievx7L5Hwwx1OBApRaPeIpQz0rsHrjaQWttDAkGdZ0OC2kmUQO49Fb06FPmToMUjfSyhQJE9NfxvmRLx7tSbdf1c3vlZlcJ1-jd8PHPuQothlE8T5JYzNqL06j81HRR7J89QRsAwYhqfTvJ_DCyvP6aOYxcYDhhId", // cambia por "assets/foto.jpg"
  email: "angelgchip@gmail.com",
  phone: "968209654",
  phoneDisplay: "+51 968 209 654",
  whatsapp: "https://wa.me/51968209654",
  github: "https://github.com/Angelgch",
  linkedin: "https://www.linkedin.com/in/luis-angel-garcia-chipana-43b316258/",
  cv: "assets/cv.pdf", // pon tu CV en esa ruta
  contactText:
    "Disponible para posiciones junior full stack, prácticas profesionales y proyectos web a medida.",
  footer: "Hecho con HTML, CSS y JavaScript · modo claro/oscuro",
};

/* ---------- PROYECTOS PRINCIPALES (webs completas) ----------
   featured: true  -> sale primero.   date: "AAAA-MM" para ordenar.
   image: ruta o URL (si la dejas vacía, muestra un recuadro).      */
const FEATURED_PROJECTS = [
  {
    title: "Khipu — Control de Gastos y Presupuestos",
    category: "Finanzas personales",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    image: "assets/proyectos/proyecto-1.png",
    web: "#",
    github: "#",
    does: "Registra ingresos y gastos recurrentes, clasifica movimientos por categoría y genera reportes mensuales exportables.",
    solves:
      "Reemplaza hojas de cálculo manuales propensas a errores por alertas tempranas cuando una categoría supera el 80 % del presupuesto.",
    used: "Next.js App Router, API REST tipada con TypeScript, Prisma ORM sobre PostgreSQL y autenticación con JWT en cookies seguras.",
    featured: true,
    date: "2026-02",
  },
  {
    title: "TurnoFácil — Reservas para Estudios",
    category: "Gestión de citas",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAtRklqotdFSWxYjB31DySiNAvIbAq1jvS6YL_ZenV4fXZtl-nxZqfBa-o4dbwxVifJwsNDEAXptGcAa9Ik9rBrS2avsaaw6o7ApxyROw-fqJwqc4xHdG0VK5jDugzmF3oXGkhDgCJB27rJ6qS9EkLNIopVFq-xCBnHL-UheqqUwyr8q3Vm7RIbBoEkTm6",
    web: "#",
    github: "#",
    does: "Permite a clientes agendar horarios disponibles en segundos y al administrador gestionar bloqueos, confirmaciones y cancelaciones.",
    solves:
      "Elimina las reservas duplicadas por mensajes sueltos y reduce inasistencias con recordatorios automáticos por correo.",
    used: "Frontend en React + Tailwind CSS, backend en Node.js con Express, validación con Zod y persistencia en MongoDB Atlas.",
    featured: true,
    date: "2025-11",
  },
  // ← pega aquí más proyectos principales
];

/* ---------- PROYECTOS PEQUEÑOS ---------- */
const SMALL_PROJECTS = [
  {
    title: "CSV a JSON CLI",
    type: "Script",
    tags: ["Node.js", "Streams"],
    description:
      "Herramienta de terminal en Node.js que valida columnas, limpia duplicados y convierte archivos CSV grandes por streaming.",
    github: "#",
    demo: "",
    date: "2025-09",
  },
  {
    title: "Acortador de URLs",
    type: "API simple",
    tags: ["Fastify", "SQLite"],
    description:
      "Microservicio con estadísticas básicas de clics, límite de peticiones y redirecciones cacheadas.",
    github: "#",
    demo: "#",
    date: "2025-07",
  },
  {
    title: "Selector de Fechas",
    type: "Componente",
    tags: ["React", "ARIA"],
    description:
      "Calendario accesible navegable por teclado con soporte de rangos, sin dependencias externas de UI.",
    github: "#",
    demo: "#",
    date: "2025-05",
  },
  // ← pega aquí más proyectos pequeños
];

/* ---------- CONOCIMIENTOS (icono = nombre de Material Symbols) ---------- */
const SKILLS = [
  {
    group: "Frontend",
    icon: "web",
    items: [
      "HTML5 & CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    group: "Backend",
    icon: "dns",
    items: ["Node.js", "Express", "APIs REST", "Python", "JWT & OAuth"],
  },
  {
    group: "Bases de datos",
    icon: "database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "SQLite"],
  },
  {
    group: "Herramientas",
    icon: "build",
    items: ["Git & GitHub", "Docker", "Postman", "Vercel & Railway", "Figma"],
  },
];

/* ---------- CERTIFICACIONES ---------- */
const CERTIFICATIONS = [
  {
    name: "Full Stack Open",
    issuer: "University of Helsinki",
    year: "2026",
    url: "#",
  },
  {
    name: "Relational Database & SQL",
    issuer: "freeCodeCamp",
    year: "2025",
    url: "#",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    url: "#",
  },
  // ← pega aquí más certificaciones
];

/* ---------- AJUSTES DE LA LISTA ---------- */
const SETTINGS = { featuredPerPage: 3, smallPerPage: 6, certsPerPage: 6 };
