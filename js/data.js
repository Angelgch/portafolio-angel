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
    title: "Smart Talent Group — Plataforma Interna (Oficial)",
    category: "Sistema Empresarial / Prácticas",
    tags: ["Laravel", "PHP", "MySQL", "Vite", "Bootstrap", "Artillery"],
    image: "assets/proyectos/stg-platform.png",
    web: "#", // Pon tu enlace si es público
    github: "#", // Pon tu enlace de GitHub
    does: "Plataforma web integral para gestionar y agilizar el flujo administrativo interno de la empresa.",
    solves: "Automatiza procesos manuales y asegura la integridad de los datos, escalando un prototipo inicial a un sistema de nivel producción con pruebas de carga.",
    used: "Laravel con Blade y Vite para el frontend, MySQL para la base de datos, PNPM para gestión de paquetes y pruebas de calidad con PHPUnit, Dusk y Artillery.",
    featured: true,
    date: "2026-12",
  },
  {
    title: "Smart Talent Group — Capstone (Prototipo Funcional)",
    category: "Proyecto Académico",
    tags: ["Laravel", "PHP", "MySQL", "Vite", "NPM"],
    image: "assets/proyectos/stg-capstone.png",
    web: "#",
    github: "#", 
    does: "Prototipo funcional inicial para la gestión administrativa, desarrollado como proyecto de curso.",
    solves: "Estableció la arquitectura base y los flujos críticos del sistema, validando la idea de negocio antes de construir la versión robusta.",
    used: "Laravel, PHP, MySQL (base de datos stg-capstone), Vite, Bootstrap y NPM para la gestión de dependencias.",
    featured: true,
    date: "2026-07",
  },
  {
    title: "BohoVestire — Inventario y Finanzas Móvil",
    category: "App Móvil / Proyecto Personal",
    tags: ["Kotlin", "Jetpack Compose", "Android", "Room", "MVVM"],
    image: "assets/proyectos/bohovestire.png",
    web: "#", // Si no tiene web, déjalo en "#"
    github: "#", 
    does: "Aplicación móvil nativa para Android que gestiona inventario de productos, clientes, deudas y finanzas personales de forma local.",
    solves: "Elimina el uso de cuadernos o Excel al permitir exportar estados de cuenta en imagen para WhatsApp, generar reportes en Excel y proteger datos financieros con huella y modo privado.",
    used: "Kotlin con Jetpack Compose para UI declarativa, arquitectura MVVM, Room para base de datos local, StateFlow, WorkManager para tareas en segundo plano y Coil para imágenes.",
    featured: true,
    date: "2026-11",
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
