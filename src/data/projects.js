// Datos de los proyectos. Cada texto visible es { es, en }.
// Los commits son commits propios, sin merges (dato proporcionado por Paulo).
// `featured` marca los proyectos destacados.
// Lo que no está verificado queda como TODO(paulo) con un texto neutro.

import rsMap from "../assets/capturas/rutasegura-mapa.webp";
import rsRoutes from "../assets/capturas/rutasegura-rutas.webp";
import rsDark from "../assets/capturas/rutasegura-oscuro.webp";
import kuniBoard from "../assets/capturas/kuni-tablero.webp";
import kuniRecord from "../assets/capturas/kuni-expediente.webp";
import kuniList from "../assets/capturas/kuni-censo.webp";
import cfdiReview from "../assets/capturas/cfdi-revision.webp";
import cfdiHome from "../assets/capturas/cfdi-tablero.webp";
import cfdiQueue from "../assets/capturas/cfdi-bandeja.webp";
import pxStats from "../assets/capturas/projexus-estadisticas.webp";
import pxProjects from "../assets/capturas/projexus-proyectos.webp";
import pxCalls from "../assets/capturas/projexus-convocatorias.webp";
import caamCatalog from "../assets/capturas/caam-catalogo.webp";
import caamHome from "../assets/capturas/caam-inicio.webp";

// `shots` son capturas propias de cada proyecto corriendo en local con datos ficticios.


export const projects = [
  {
    id: "rutasegura",
    featured: true,
    year: 2026,
    title: "RutaSegura ITM",
    period: { es: "nov 2026", en: "Nov 2026" },
    context: { es: "HackaPony 2026", en: "HackaPony 2026" },
    award: { es: "1er lugar", en: "1st place" },
    team: { es: "Equipo de 4 · hackathon de 8 horas", en: "Team of 4 · 8-hour hackathon" },
    role: { es: "Front-end y UX móvil", en: "Front end and mobile UX" },
    commits: 64,
    accent: "249 145 50",
    // Fuente: data/routes.json, duración del hackathon y commits propios.
    stats: [
      { value: "13", label: { es: "rutas de Morelia", en: "Morelia routes" } },
      { value: "8", label: { es: "horas de hackathon", en: "hackathon hours" } },
      { value: "64", label: { es: "commits propios", en: "commits of my own" } },
    ],
    summary: {
      es: "Aplicación web de movilidad urbana para Morelia: mapa con rutas de transporte, selector «¿A dónde vas?» y reportes de incidentes.",
      en: "Urban mobility web app for Morelia: a map with transit routes, a “Where are you going?” selector and incident reports.",
    },
    stack: ["Next.js", "Supabase", "MapLibre / Mapbox", "Turf"],
    demo: "https://movilidadurbanaitm.vercel.app/morelia",
    code: "https://github.com/EnrMar17/Hackapony",
    phone: true,
    credit: { es: "Demo pública. Mapa © Mapbox © OpenStreetMap.", en: "Public demo. Map © Mapbox © OpenStreetMap." },
    shots: [
      { src: rsMap, alt: { es: "Mapa de Morelia con dos rutas y sus unidades", en: "Map of Morelia with two routes and their vehicles" } },
      { src: rsRoutes, alt: { es: "Selector con las 13 rutas", en: "Selector with the 13 routes" } },
      { src: rsDark, alt: { es: "El mapa en modo oscuro", en: "The map in dark mode" } },
    ],
    case: {
      // TODO(paulo): confirma el planteamiento exacto del reto de HackaPony 2026.
      problem: {
        es: "Construir en 8 horas, con un equipo de 4, una herramienta de movilidad urbana para Morelia.",
        en: "Build, in 8 hours and with a team of 4, an urban mobility tool for Morelia.",
      },
      contribution: {
        es: "Front-end y experiencia móvil: 64 commits propios, casi todos en componentes, sobre todo el panel del mapa y la experiencia en celular.",
        en: "Front end and mobile experience: 64 commits of my own, almost all in components, mainly the map panel and the phone experience.",
      },
      // Fuente: RUTAS_VERIFICADAS.md y src/data/routes.json del repo.
      result: {
        es: "🏆 1er lugar. La app quedó desplegada con 13 rutas de Morelia, 5 de ellas verificadas con OpenStreetMap y Moovit, selector «¿A dónde vas?» y reportes de incidentes.",
        en: "🏆 1st place. The app was deployed with 13 Morelia routes, 5 of them verified against OpenStreetMap and Moovit, a “Where are you going?” selector and incident reports.",
      },
      note: {
        es: "El esquema de la base de datos, las políticas RLS, los triggers y el tiempo real fueron principalmente de César. Las unidades están simuladas (no hay GPS) y las rutas vienen de OpenStreetMap, no son datos oficiales.",
        en: "The database schema, RLS policies, triggers and realtime were mostly César's work. Vehicles are simulated (no GPS) and routes come from OpenStreetMap, not official data.",
      },
    },
  },
  {
    id: "projexus",
    year: 2025,
    title: "ProjeXus",
    period: { es: "mar–may 2025", en: "Mar–May 2025" },
    context: { es: "Proyecto de equipo", en: "Team project" },
    team: null,
    role: { es: "Full-stack", en: "Full stack" },
    commits: 14,
    accent: "70 130 200",
    summary: {
      es: "Plataforma para gestionar convocatorias de proyectos: registro de equipos e instituciones, evaluación por jueces con rúbricas y reconocimientos en PDF con QR verificable.",
      en: "Platform to manage project calls: team and institution registration, judge evaluation with rubrics, and PDF certificates with a verifiable QR code.",
    },
    stack: ["Spring Boot", "Next.js", "PostgreSQL"],
    demo: null,
    code: "https://github.com/TonyMed12/ProjeXus",
    shots: [
      { src: pxStats, alt: { es: "Estadísticas generales del administrador", en: "Administrator statistics" } },
      { src: pxProjects, alt: { es: "Lista de proyectos registrados", en: "List of registered projects" } },
      { src: pxCalls, alt: { es: "Convocatorias abiertas para participantes", en: "Open calls for participants" } },
    ],
    case: {
      problem: {
        es: "Gestionar convocatorias de proyectos de punta a punta: inscribir equipos e instituciones, evaluarlos con rúbricas y emitir reconocimientos verificables.",
        en: "Manage project calls end to end: enroll teams and institutions, evaluate them with rubrics and issue verifiable certificates.",
      },
      contribution: {
        es: "Full-stack con Spring Boot, Next.js y PostgreSQL: 14 commits propios en controladores, servicios, DTO, seguridad (JWT, 2FA y correo) y frontend.",
        en: "Full stack with Spring Boot, Next.js and PostgreSQL: 14 commits of my own in controllers, services, DTOs, security (JWT, 2FA and email) and the front end.",
      },
      // TODO(paulo): agrega un resultado concreto (usuarios, demo, entrega).
      result: {
        es: "El proyecto cubre el flujo de convocatoria, evaluación y reconocimiento en PDF con QR.",
        en: "The project covers the call, evaluation and PDF-with-QR certificate flow.",
      },
      note: {
        es: "El backend lo lideró César; yo trabajé sobre esa base.",
        en: "César led the backend; I worked on top of that base.",
      },
    },
  },
  {
    id: "kuni",
    featured: true,
    year: 2026,
    title: "Kuni",
    period: { es: "sep 2026", en: "Sep 2026" },
    context: { es: "Innovation Fest 2026", en: "Innovation Fest 2026" },
    team: null,
    role: { es: "Full-stack: dominio, pruebas y ML", en: "Full stack: domain, tests and ML" },
    commits: 24,
    accent: "56 160 220",
    stats: [
      { value: "17", label: { es: "variables en el modelo", en: "variables in the model" } },
      { value: "15", label: { es: "commits de pruebas", en: "test commits" } },
      { value: "24", label: { es: "commits propios", en: "commits of my own" } },
    ],
    summary: {
      es: "Plataforma de monitoreo remoto de pacientes con diabetes o hipertensión: seguimiento de medicación, mediciones y citas por mensajería, y un tablero clínico con reglas explicables.",
      en: "Remote monitoring platform for patients with diabetes or hypertension: medication, measurement and appointment follow-up by messaging, plus a clinical dashboard with explainable rules.",
    },
    stack: ["Next.js", "TypeScript", "Supabase"],
    demo: null,
    code: "https://github.com/EnrMar17/Kuni",
    shots: [
      { src: kuniBoard, alt: { es: "Tablero del consultorio con pacientes ordenados por prioridad", en: "Clinic dashboard with patients sorted by priority" } },
      { src: kuniRecord, alt: { es: "Expediente con mediciones, motivos de prioridad y calendario de tomas", en: "Patient record with measurements, priority reasons and medication calendar" } },
      { src: kuniList, alt: { es: "Censo clínico con filtros por prioridad", en: "Patient list with priority filters" } },
    ],
    case: {
      problem: {
        es: "Dar seguimiento a pacientes crónicos en unidades de primer nivel de atención, priorizando a quien necesita revisión médica con reglas que se puedan explicar.",
        en: "Follow up chronic patients in primary-care units, prioritizing who needs medical review with rules that can be explained.",
      },
      contribution: {
        es: "Full-stack: lógica de dominio, pruebas y servicio de ML. 24 commits propios; 15 son de pruebas y 7 de domain-core. Microservicio de ML en Python (FastAPI + scikit-learn): expone POST /predecir-riesgo y estima la probabilidad de descompensación de un paciente a partir de 17 variables (presión, glucosa, tendencias y adherencia). Es un panel extra, desactivable y marcado como no validado clínicamente; nunca dispara alertas por sí solo: las alertas salen de las reglas explicables (evaluateRisk), y si el servicio falla el tablero sigue funcionando.",
        en: "Full stack: domain logic, tests and the ML service. 24 commits of my own; 15 are tests and 7 are domain-core. ML microservice in Python (FastAPI + scikit-learn): it exposes POST /predecir-riesgo and estimates a patient's probability of decompensation from 17 variables (blood pressure, glucose, trends and adherence). It is an extra panel that can be turned off and is labeled as not clinically validated; it never triggers alerts on its own: alerts come from the explainable rules (evaluateRisk), and if the service fails the dashboard keeps working.",
      },
      // TODO(paulo): agrega un resultado verificable (demo, evaluación, resultado del Innovation Fest).
      result: {
        es: "Proyecto desarrollado en el Innovation Fest 2026.",
        en: "Project built at Innovation Fest 2026.",
      },
      note: {
        es: "Las migraciones, la API y los webhooks fueron sobre todo de César.",
        en: "Migrations, the API and webhooks were mostly César's work.",
      },
    },
  },
  {
    id: "cfdi",
    featured: true,
    year: 2026,
    title: { es: "Gestor de facturas CFDI", en: "CFDI invoice manager" },
    period: { es: "dic 2026", en: "Dec 2026" },
    context: { es: "Proyecto escolar en equipo", en: "Team school project" },
    team: null,
    role: { es: "Front-end: revisión, carga y accesibilidad", en: "Front end: review, upload and accessibility" },
    // Commits propios sin merges en TonyMed12/gestor-cfdi, al 21 dic 2026.
    commits: 8,
    accent: "24 160 118",
    // Fuente: scripts/clave-prod-serv.json y supabase/69-reglas-de-fabrica.sql del repo; los dos primeros son del equipo.
    stats: [
      { value: "52,513", label: { es: "claves del SAT en catálogo", en: "SAT codes in the catalog" } },
      { value: "506", label: { es: "reglas de clasificación", en: "classification rules" } },
      { value: "8", label: { es: "commits propios", en: "commits of my own" } },
    ],
    summary: {
      es: "Aplicación web para despachos contables: lee y valida facturas electrónicas mexicanas (CFDI), propone su clasificación y resume cada periodo. La decisión final siempre es del contador.",
      en: "Web app for accounting firms: it reads and validates Mexican electronic invoices (CFDI), suggests how to classify them and summarizes each period. The accountant always makes the final decision.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    demo: null,
    code: "https://github.com/TonyMed12/gestor-cfdi",
    shots: [
      { src: cfdiReview, alt: { es: "Revisión de una factura, con la confianza y el motivo de cada concepto", en: "Invoice review, with the confidence and reason for each item" } },
      { src: cfdiHome, alt: { es: "Tablero con las facturas y documentos pendientes", en: "Dashboard with pending invoices and documents" } },
      { src: cfdiQueue, alt: { es: "Bandeja de revisión ordenada por prioridad", en: "Review queue sorted by priority" } },
    ],
    case: {
      problem: {
        es: "Reunir las facturas de cada cliente de un despacho y revisarlas sin perder de vista por qué el sistema propone cada categoría.",
        en: "Gather the invoices of each client of an accounting firm and review them without losing sight of why the system suggests each category.",
      },
      contribution: {
        es: "8 commits propios en las pantallas. La revisión muestra la confianza, el motivo y la alternativa de cada concepto; la carga ya no cuenta como fallido un archivo guardado pero excluido o cancelado; el detalle aclara si una factura es gasto o ingreso del cliente, y los botones conservan su nombre accesible mientras cargan.",
        en: "8 commits of my own on the screens. The review shows the confidence, reason and alternative for each item; uploads no longer count a saved but excluded or cancelled file as failed; the detail view states whether an invoice is an expense or income for the client, and buttons keep their accessible name while loading.",
      },
      result: {
        es: "El contador ve en la misma pantalla la clasificación propuesta y las razones para aprobarla o corregirla.",
        en: "The accountant sees the suggested classification and the reasons to approve or correct it on the same screen.",
      },
      note: {
        es: "La lectura y validación de facturas, la clasificación y la base de datos fueron trabajo de mis compañeros. Yo entré en la etapa final, en las pantallas.",
        en: "Invoice reading and validation, classification and the database were my teammates' work. I joined in the final stage, on the screens.",
      },
    },
  },
  {
    id: "caam",
    year: 2026,
    title: "Adopciones CAAM",
    period: { es: "sep 2025 – mar 2026", en: "Sep 2025 – Mar 2026" },
    context: { es: "Centro de Atención Animal de Morelia", en: "Morelia Animal Care Center" },
    team: null,
    role: { es: "Front-end y cifrado AES-256-GCM", en: "Front end and AES-256-GCM encryption" },
    commits: 18,
    accent: "217 119 60",
    summary: {
      es: "Plataforma web para gestionar adopciones de mascotas: catálogo, solicitudes, citas, seguimiento posterior y panel administrativo.",
      en: "Web platform to manage pet adoptions: catalog, requests, appointments, post-adoption follow-up and an admin panel.",
    },
    stack: ["Next.js", "Supabase"],
    // https://caamorelia.vercel.app (campo «homepage» del repo) respondió 503, despliegue en pausa, el 21 dic 2026.
    demo: null,
    code: "https://github.com/TonyMed12/Adopciones-CAAM",
    shots: [
      { src: caamCatalog, alt: { es: "Catálogo de mascotas disponibles", en: "Catalog of available pets" } },
      { src: caamHome, alt: { es: "Página de inicio del Centro de Atención Animal", en: "Animal care center home page" } },
    ],
    case: {
      problem: {
        es: "Ordenar el proceso de adopción del CAAM: del catálogo y la solicitud a la cita y el seguimiento.",
        en: "Organize the CAAM adoption process: from catalog and request to appointment and follow-up.",
      },
      contribution: {
        es: "Front-end (componentes, páginas y dashboards) y módulo de cifrado AES-256-GCM (funciones encrypt/decrypt) listo para integrarse. 18 commits propios.",
        en: "Front end (components, pages and dashboards) and an AES-256-GCM encryption module (encrypt/decrypt functions) ready to be integrated. 18 commits of my own.",
      },
      // TODO(paulo): confirma qué datos protegerá o protege el módulo de cifrado y el uso real del sitio.
      result: {
        es: "La plataforma incluye catálogo, solicitudes, citas, seguimiento y panel administrativo.",
        en: "The platform includes a catalog, requests, appointments, follow-up and an admin panel.",
      },
      note: {
        es: "La API y la base de datos fueron sobre todo de José Antonio.",
        en: "The API and the database were mostly José Antonio's work.",
      },
    },
  },
  {
    id: "lms",
    year: 2025,
    title: { es: "Inteligencia de negocios aplicada a un LMS", en: "Business intelligence applied to an LMS" },
    period: { es: "may 2025", en: "May 2025" },
    context: { es: "Feria de Proyectos de Investigación Tecnológica, 7.ª edición", en: "Technological Research Project Fair, 7th edition" },
    award: { es: "1er lugar", en: "1st place" },
    team: null,
    // Fuente: CV y diploma del 23 de mayo de 2025.
    role: { es: "Datos y dashboards", en: "Data and dashboards" },
    commits: null,
    summary: {
      es: "Solución de inteligencia de negocios integrada en Moodle: procesa los datos que genera la plataforma y los muestra en dashboards para analizar el desempeño académico y apoyar decisiones.",
      en: "Business intelligence solution integrated into Moodle: it processes the data the platform generates and shows it in dashboards to analyze academic performance and support decisions.",
    },
    stack: ["Moodle"],
    demo: null,
    code: null,
    image: null,
    case: null,
  },
  {
    id: "ia",
    year: 2026,
    title: "Inteligencia Artificial",
    context: { es: "Materia de la carrera", en: "Coursework" },
    team: null,
    role: { es: "Proyectos de la materia", en: "Course projects" },
    commits: null,
    summary: {
      es: "Tres proyectos de la materia en Python: un juego en pygame con árbol de decisión y red neuronal, dos CNN con Keras y un LoRA de Stable Diffusion.",
      en: "Three course projects in Python: a pygame game with a decision tree and a neural network, two CNNs in Keras and a Stable Diffusion LoRA.",
    },
    stack: ["Python", "pygame", "scikit-learn", "Keras / TensorFlow", "Diffusers / PEFT"],
    demo: null,
    code: "https://github.com/Rudy-77/IA",
    image: null,
    case: {
      problem: {
        es: "Aplicar la materia de IA en tres proyectos: modelos que juegan, clasifican imágenes y adaptan un modelo generativo.",
        en: "Apply the AI course in three projects: models that play, classify images and adapt a generative model.",
      },
      // TODO(paulo): confirma si los tres proyectos fueron individuales y qué parte hiciste en cada uno.
      contribution: {
        es: "Proyecto 1: árbol de decisión y red neuronal (scikit-learn) para esquivar en pygame. Proyecto 2: dos CNN con Keras, de caras y de catástrofes. Proyecto 3: ajuste fino de Stable Diffusion 1.5 con LoRA (Diffusers/PEFT).",
        en: "Project 1: decision tree and neural network (scikit-learn) to dodge in pygame. Project 2: two CNNs in Keras, for faces and disasters. Project 3: Stable Diffusion 1.5 fine-tuning with LoRA (Diffusers/PEFT).",
      },
      result: {
        es: "Proyecto 2: exactitud de prueba de 0.9782 en el modelo de caras y de 0.4903 en el de catástrofes.",
        en: "Project 2: test accuracy of 0.9782 on the faces model and 0.4903 on the disasters model.",
      },
      noteTitle: { es: "Nota", en: "Note" },
      note: {
        es: "El 0.4903 es un resultado modesto y lo reporto tal cual; el repositorio documenta los experimentos. Repositorio de la materia.",
        en: "0.4903 is a modest result and I report it as it is; the repository documents the experiments. Course repository.",
      },
    },
  },
];
