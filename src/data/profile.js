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

// TODO(paulo): confirma o ajusta esta lista.
export const growth = {
  using: ["React", "Next.js", "Tailwind CSS", "Spring Boot", "PostgreSQL", "Supabase", "Git"],
  learning: [
    { es: "IA/ML: Keras, scikit-learn y ajuste fino con LoRA", en: "AI/ML: Keras, scikit-learn and LoRA fine-tuning" },
    { es: "Pruebas automatizadas con Vitest", en: "Automated testing with Vitest" },
  ],
  // TODO(paulo): confirma esta lista.
  residency: [
    { es: "Pruebas", en: "Testing" },
    { es: "CI/CD", en: "CI/CD" },
    { es: "Arquitectura de software", en: "Software architecture" },
    { es: "Despliegue en la nube", en: "Cloud deployment" },
  ],
};

// TODO(paulo): agrega semestre o periodo y promedio si quieres mostrarlos.
export const education = {
  degree: { es: "Ingeniería en Sistemas Computacionales", en: "B.Sc. in Computer Systems Engineering" },
  school: { es: "Instituto Tecnológico de Morelia", en: "Instituto Tecnológico de Morelia" },
};
