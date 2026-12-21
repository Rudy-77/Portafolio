// Datos de los proyectos. Cada texto visible es { es, en }.
// Los commits son commits propios, sin merges (dato proporcionado por Paulo).
// Lo que no está verificado queda como TODO(paulo) con un texto neutro.

export const projects = [
  {
    id: "rutasegura",
    year: 2026,
    title: "RutaSegura ITM",
    period: { es: "nov 2026", en: "Nov 2026" },
    context: { es: "HackaPony 2026", en: "HackaPony 2026" },
    award: { es: "1er lugar", en: "1st place" },
    team: { es: "Equipo de 4 · hackathon de 8 horas", en: "Team of 4 · 8-hour hackathon" },
    role: { es: "Front-end y UX móvil", en: "Front end and mobile UX" },
    commits: 64,
    summary: {
      es: "Aplicación web de movilidad urbana para Morelia: mapa con rutas de transporte, selector «¿A dónde vas?» y reportes de incidentes.",
      en: "Urban mobility web app for Morelia: a map with transit routes, a “Where are you going?” selector and incident reports.",
    },
    stack: ["Next.js", "Supabase", "MapLibre / Mapbox", "Turf"],
    demo: "https://movilidadurbanaitm.vercel.app/morelia",
    code: "https://github.com/EnrMar17/Hackapony",
    image: null,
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
    summary: {
      es: "Plataforma para gestionar convocatorias de proyectos: registro de equipos e instituciones, evaluación por jueces con rúbricas y reconocimientos en PDF con QR verificable.",
      en: "Platform to manage project calls: team and institution registration, judge evaluation with rubrics, and PDF certificates with a verifiable QR code.",
    },
    stack: ["Spring Boot", "Next.js", "PostgreSQL"],
    demo: null,
    code: "https://github.com/TonyMed12/ProjeXus",
    image: "/Projexus.jpg",
    imageAlt: {
      es: "Pantalla de inicio de sesión de ProjeXus con el logotipo y el formulario de correo y contraseña.",
      en: "ProjeXus sign-in screen with the logo and the email and password form.",
    },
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
    year: 2026,
    title: "Kuni",
    period: { es: "sep 2026", en: "Sep 2026" },
    context: { es: "Innovation Fest 2026", en: "Innovation Fest 2026" },
    team: null,
    role: { es: "Full-stack: dominio, pruebas y ML", en: "Full stack: domain, tests and ML" },
    commits: 24,
    summary: {
      es: "Plataforma de monitoreo remoto de pacientes con diabetes o hipertensión: seguimiento de medicación, mediciones y citas por mensajería, y un tablero clínico con reglas explicables.",
      en: "Remote monitoring platform for patients with diabetes or hypertension: medication, measurement and appointment follow-up by messaging, plus a clinical dashboard with explainable rules.",
    },
    stack: ["Next.js", "TypeScript", "Supabase"],
    demo: null,
    code: "https://github.com/EnrMar17/Kuni",
    image: null,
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
    id: "caam",
    year: 2026,
    title: "Adopciones CAAM",
    period: { es: "sep 2025 – mar 2026", en: "Sep 2025 – Mar 2026" },
    context: { es: "Centro de Atención Animal de Morelia", en: "Morelia Animal Care Center" },
    team: null,
    role: { es: "Front-end y cifrado AES-256-GCM", en: "Front end and AES-256-GCM encryption" },
    commits: 18,
    summary: {
      es: "Plataforma web para gestionar adopciones de mascotas: catálogo, solicitudes, citas, seguimiento posterior y panel administrativo.",
      en: "Web platform to manage pet adoptions: catalog, requests, appointments, post-adoption follow-up and an admin panel.",
    },
    stack: ["Next.js", "Supabase"],
    // https://caamorelia.vercel.app (campo «homepage» del repo) respondió 503, despliegue en pausa, el 21 dic 2026.
    demo: null,
    code: "https://github.com/TonyMed12/Adopciones-CAAM",
    image: null,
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
    id: "ia",
    year: 2026,
    title: "Inteligencia Artificial",
    context: { es: "Coursework", en: "Coursework" },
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
