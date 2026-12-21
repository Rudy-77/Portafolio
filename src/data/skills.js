// Tecnologías por área y en qué proyecto aparece cada una.
// Fuentes: package.json, pom.xml y requirements.txt de cada repositorio, y el CV
// (HepatoIA, Moodle y lo que no trae proyecto).
export const skillProjects = [
  { id: "rutasegura", name: "RutaSegura" },
  { id: "kuni", name: "Kuni" },
  { id: "cfdi", name: { es: "Gestor CFDI", en: "CFDI manager" } },
  { id: "projexus", name: "ProjeXus" },
  { id: "caam", name: "Adopciones CAAM" },
  { id: "hepatoia", name: "HepatoIA" },
  { id: "ia", name: { es: "Materia de IA", en: "AI course" } },
];

const web = ["rutasegura", "kuni", "cfdi", "projexus", "caam"];

export const skillAreas = [
  {
    id: "pantallas",
    title: { es: "Pantallas", en: "Screens" },
    items: [
      { name: "React", icon: "react", in: web },
      { name: "Next.js", icon: "next", in: web },
      { name: "TypeScript", icon: "ts", in: web },
      { name: "Tailwind CSS", icon: "tailwind", in: web },
      { name: "JavaScript", icon: "js", in: [] },
      { name: { es: "HTML y CSS", en: "HTML and CSS" }, icon: "html", in: web },
      { name: "PyQt", in: ["hepatoia"] },
    ],
  },
  {
    id: "servidor",
    title: { es: "Servidor", en: "Server" },
    items: [
      { name: "Java", icon: "java", in: ["projexus"] },
      { name: "Spring Boot", icon: "spring", in: ["projexus"] },
      { name: "Spring Security", icon: "security", in: ["projexus"] },
      { name: "JWT", icon: "jwt", in: ["projexus"] },
      { name: "Python", in: ["kuni", "hepatoia", "ia"] },
      { name: "FastAPI", in: ["kuni"] },
      { name: { es: "C y C++", en: "C and C++" }, in: [] },
    ],
  },
  {
    id: "datos",
    title: { es: "Datos y modelos", en: "Data and models" },
    items: [
      { name: "PostgreSQL", icon: "postgres", in: web },
      { name: "Supabase", icon: "supabase", in: ["rutasegura", "kuni", "cfdi", "caam"] },
      { name: "SQLite", in: ["hepatoia"] },
      { name: { es: "MySQL y SQL Server", en: "MySQL and SQL Server" }, in: [] },
      { name: "scikit-learn", in: ["kuni", "ia"] },
      { name: "Keras", in: ["ia"] },
      { name: { es: "Dashboards en Moodle", en: "Moodle dashboards" }, in: [] },
    ],
  },
  {
    id: "equipo",
    title: { es: "Trabajo en equipo", en: "Teamwork" },
    items: [
      { name: { es: "Git y GitHub", en: "Git and GitHub" }, icon: "git", in: [...web, "ia"] },
      { name: "Vitest", icon: "vitest", in: ["kuni", "caam"] },
      { name: "Linux", icon: "linux", in: [] },
      { name: "Scrum", in: [] },
      { name: "Jira", in: [] },
      { name: "UML", in: [] },
    ],
  },
];
