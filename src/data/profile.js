import iaGame from "../assets/capturas/ia-juego.webp";
import kuniModel from "../assets/capturas/kuni-prediccion.webp";
import iaLora from "../assets/capturas/ia-lora.webp";

// Contenido del perfil: contacto, trayectoria, crecimiento y formación.

export const contacts = [
  { id: "email", href: "mailto:pau876171@gmail.com", icon: "/mail.svg", label: "pau876171@gmail.com", name: { es: "Correo", en: "Email" } },
  { id: "email2", href: "mailto:pannesito10@gmail.com", icon: "/mail.svg", label: "pannesito10@gmail.com", name: { es: "Correo alterno", en: "Alternate email" } },
  { id: "github", href: "https://github.com/Rudy-77", icon: "/github.svg", label: "github.com/Rudy-77", name: { es: "GitHub", en: "GitHub" } },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/paulo-c-p%C3%A9rez-mtz-34734b302/",
    icon: "/linkdl.svg",
    label: { es: "Perfil de LinkedIn", en: "LinkedIn profile" },
    name: { es: "LinkedIn", en: "LinkedIn" },
  },
];

// Datos que se muestran en los arcos de la portada (proporcionados por Paulo y su CV).
export const highlights = [
  {
    id: "promedio",
    value: { es: "89", en: "89" },
    label: { es: "de promedio general, sobre 100", en: "grade average, out of 100" },
  },
  {
    id: "premios",
    value: { es: "2", en: "2" },
    label: {
      es: "primeros lugares: HackaPony 2026 y Feria de Proyectos ISC 2025",
      en: "first places: HackaPony 2026 and the 2025 ISC Project Fair",
    },
  },
  {
    id: "oracle",
    value: { es: "Oracle", en: "Oracle" },
    label: { es: "certificado en AI Foundations", en: "certified in AI Foundations" },
  },
  {
    id: "ingles",
    value: { es: "B2", en: "B2" },
    label: { es: "de inglés", en: "level English" },
  },
];

// Lo que Paulo quiere aprender en la residencia.
export const residencyGoals = [
  { es: "pruebas", en: "testing" },
  { es: "CI/CD", en: "CI/CD" },
  { es: "arquitectura de software", en: "software architecture" },
  { es: "despliegue en la nube", en: "cloud deployment" },
];

// Fuentes: CV, diploma de la feria, certificado de Oracle y commits de cada repositorio.
export const timeline = [
  { id: "ingreso", date: { es: "2022", en: "2022" }, title: { es: "Ingreso al Tecnológico de Morelia", en: "Started at Tecnológico de Morelia" }, detail: { es: "Ingeniería en Sistemas Computacionales", en: "Computer Systems Engineering" } },
  { id: "projexus", date: { es: "mar 2025", en: "Mar 2025" }, title: { es: "ProjeXus", en: "ProjeXus" }, detail: { es: "Full-stack en equipo, con Spring Boot y Next.js", en: "Full stack in a team, with Spring Boot and Next.js" } },
  { id: "feria", win: true, date: { es: "may 2025", en: "May 2025" }, title: { es: "Primer lugar en la Feria de Proyectos", en: "First place at the Project Fair" }, detail: { es: "Inteligencia de negocios aplicada a un LMS", en: "Business intelligence applied to an LMS" } },
  { id: "caam", date: { es: "sep 2025", en: "Sep 2025" }, title: { es: "Adopciones CAAM", en: "Adopciones CAAM" }, detail: { es: "Front-end y módulo de cifrado, hasta marzo de 2026", en: "Front end and encryption module, until March 2026" } },
  { id: "aderis", date: { es: "may 2026", en: "May 2026" }, title: { es: "ADERIS CARE en Innovatec", en: "ADERIS CARE at Innovatec" }, detail: { es: "Etapa local, con un modelo de apoyo al diagnóstico de melanoma", en: "Local stage, with a model to support melanoma diagnosis" } },
  { id: "oracle", date: { es: "may 2026", en: "May 2026" }, title: { es: "Certificación de Oracle", en: "Oracle certification" }, detail: { es: "OCI 2025 AI Foundations Associate", en: "OCI 2025 AI Foundations Associate" } },
  { id: "kuni", date: { es: "sep 2026", en: "Sep 2026" }, title: { es: "Kuni en Innovation Fest", en: "Kuni at Innovation Fest" }, detail: { es: "Dominio, pruebas y servicio de ML", en: "Domain logic, tests and ML service" } },
  { id: "hepatoia", date: { es: "oct 2026", en: "Oct 2026" }, title: { es: "HepatoIA", en: "HepatoIA" }, detail: { es: "Aplicación de escritorio con machine learning", en: "Desktop app with machine learning" } },
  { id: "hackapony", win: true, date: { es: "nov 2026", en: "Nov 2026" }, title: { es: "Primer lugar en HackaPony 2026", en: "First place at HackaPony 2026" }, detail: { es: "RutaSegura ITM, en 8 horas y con un equipo de 4", en: "RutaSegura ITM, in 8 hours with a team of 4" } },
  { id: "cfdi", date: { es: "dic 2026", en: "Dec 2026" }, title: { es: "Gestor de facturas CFDI", en: "CFDI invoice manager" }, detail: { es: "Pantallas de revisión y carga", en: "Review and upload screens" } },
  { id: "egreso", next: true, date: { es: "2027", en: "2027" }, title: { es: "Egreso estimado", en: "Expected graduation" }, detail: null },
];

// Fuente: CV. Los dos primeros son proyectos sin repositorio público enlazado.
export const applied = {
  lead: {
    title: "HepatoIA",
    date: { es: "octubre de 2026", en: "October 2026" },
    summary: {
      es: "Aplicación de escritorio que ayuda a detectar hígado graso a partir de análisis clínicos de rutina. Desarrollé la aplicación: registra pacientes, calcula los índices clínicos TyG y AST/ALT, consulta las predicciones del modelo y genera reportes en PDF.",
      en: "Desktop app that helps detect fatty liver from routine lab tests. I built the application: it records patients, calculates the TyG and AST/ALT clinical indices, queries the model's predictions and generates PDF reports.",
    },
    stack: ["Python", "PyQt", "SQLite"],
    facts: [
      { value: "3", label: { es: "niveles de severidad que clasifica el modelo", en: "severity levels the model classifies" } },
      { value: { es: "11,505", en: "11,505" }, label: { es: "registros de NHANES usados como datos", en: "NHANES records used as data" } },
    ],
  },
  items: [
    {
      id: "kuni-ml",
      demo: true,
      shots: [
        { src: kuniModel, alt: { es: "Panel predictivo en el expediente, marcado como no validado clínicamente", en: "Predictive panel in the patient record, labeled as not clinically validated" } },
      ],
      title: { es: "Modelo de riesgo de Kuni", en: "Kuni risk model" },
      text: {
        es: "Microservicio en FastAPI y scikit-learn que estima el riesgo de descompensación con 17 variables. Es un panel extra, sin validación clínica, y nunca dispara alertas por sí solo.",
        en: "FastAPI and scikit-learn microservice that estimates decompensation risk from 17 variables. It is an extra panel, not clinically validated, and never triggers alerts on its own.",
      },
      link: { href: "#kuni", label: { es: "Ver Kuni", en: "See Kuni" } },
    },
    {
      id: "materia",
      shots: [
        { src: iaGame, alt: { es: "Juego en pygame: la red neuronal mueve al personaje para esquivar las pelotas", en: "Pygame game: the neural network moves the character to dodge the balls" } },
        { src: iaLora, alt: { es: "Misma instrucción en Stable Diffusion: a la izquierda el modelo base y a la derecha con el ajuste LoRA", en: "Same prompt in Stable Diffusion: base model on the left and LoRA fine-tuning on the right" } },
      ],
      title: { es: "Tres proyectos de la materia", en: "Three course projects" },
      text: {
        es: "Un juego en pygame que aprende a esquivar, dos CNN en Keras (0.9782 de exactitud en caras y 0.4903 en catástrofes) y un ajuste fino de Stable Diffusion con LoRA.",
        en: "A pygame game that learns to dodge, two CNNs in Keras (0.9782 accuracy on faces and 0.4903 on disasters) and a Stable Diffusion fine-tuning with LoRA.",
      },
      link: { href: "https://github.com/Rudy-77/IA", label: { es: "Ver código", en: "View code" } },
    },
    {
      id: "aderis",
      title: { es: "ADERIS CARE", en: "ADERIS CARE" },
      text: {
        es: "Participé en el desarrollo de un modelo de apoyo a la detección de melanoma, presentado en la etapa local de Innovatec 2026.",
        en: "I took part in developing a model to support melanoma detection, presented at the local stage of Innovatec 2026.",
      },
    },
  ],
};

export const languages = [
  { id: "es", name: { es: "Español", en: "Spanish" }, level: { es: "Lengua materna", en: "Native" } },
  { id: "en", name: { es: "Inglés", en: "English" }, level: { es: "B2. Ahora tomo el curso «Inglés Individual» para reforzarlo.", en: "B2. I'm currently taking the “Inglés Individual” course to strengthen it." } },
];

export const education = {
  degree: { es: "Ingeniería en Sistemas Computacionales", en: "B.Sc. in Computer Systems Engineering" },
  specialty: { es: "Especialidad en Tecnologías de Desarrollo de Software", en: "Specialization in Software Development Technologies" },
  school: { es: "Instituto Tecnológico de Morelia, TecNM", en: "Instituto Tecnológico de Morelia, TecNM" },
  status: { es: "2022 a la fecha. Noveno semestre, con egreso estimado en 2027.", en: "2022 to date. Ninth semester, expected graduation in 2027." },
  average: "89",
};

export const credentials = [
  {
    id: "oracle",
    title: { es: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", en: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate" },
    issuer: { es: "Oracle University", en: "Oracle University" },
    date: { es: "29 de mayo de 2026, vigente hasta el 29 de mayo de 2028", en: "May 29, 2026, valid until May 29, 2028" },
    // Enlace del código QR del certificado.
    link: {
      href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=0b0ccf00ad11bfaf45a4154673a65270cef2301ab0b56d841c122962bfa91ed8",
      label: { es: "Verificar en Oracle", en: "Verify at Oracle" },
    },
  },
  {
    id: "feria",
    win: true,
    title: { es: "Primer lugar en protocolos de investigación", en: "First place in research protocols" },
    issuer: {
      es: "Feria de Proyectos de Investigación Tecnológica de Pregrado de Ingeniería en Sistemas Computacionales, 7.ª edición, Instituto Tecnológico de Morelia",
      en: "Undergraduate Technological Research Project Fair in Computer Systems Engineering, 7th edition, Instituto Tecnológico de Morelia",
    },
    date: { es: "23 de mayo de 2025", en: "May 23, 2025" },
    note: { es: "Proyecto: Inteligencia de negocios aplicada a un LMS", en: "Project: Business intelligence applied to an LMS" },
  },
  {
    id: "hackapony",
    win: true,
    title: { es: "Primer lugar en HackaPony 2026", en: "First place at HackaPony 2026" },
    issuer: { es: "Hackathon de 8 horas, en equipo de 4", en: "8-hour hackathon, in a team of 4" },
    date: { es: "Noviembre de 2026", en: "November 2026" },
    link: { href: "#rutasegura", label: { es: "Ver RutaSegura", en: "See RutaSegura" } },
  },
];
