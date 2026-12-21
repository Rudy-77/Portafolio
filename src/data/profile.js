// Contenido del perfil: contacto, trayectoria, crecimiento y formación.

export const contacts = [
  { id: "email", href: "mailto:pau876171@gmail.com", icon: "/mail.svg", label: "pau876171@gmail.com", name: { es: "Correo", en: "Email" } },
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

// TODO(paulo): confirma o ajusta estas tres listas.
export const growth = {
  using: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Supabase", "Vitest", "Python", "Git"],
  learning: [
    { es: "IA/ML con Keras, scikit-learn y ajuste fino con LoRA", en: "AI/ML with Keras, scikit-learn and LoRA fine-tuning" },
  ],
  residency: [
    { es: "Pruebas", en: "Testing" },
    { es: "CI/CD", en: "CI/CD" },
    { es: "Arquitectura de software", en: "Software architecture" },
    { es: "Despliegue en la nube", en: "Cloud deployment" },
  ],
};

export const education = {
  degree: { es: "Ingeniería en Sistemas Computacionales", en: "B.Sc. in Computer Systems Engineering" },
  school: { es: "Instituto Tecnológico de Morelia", en: "Instituto Tecnológico de Morelia" },
};
