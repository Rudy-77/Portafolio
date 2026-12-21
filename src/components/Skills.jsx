import { useLang } from "../context/LanguageContext";
import { languages } from "../data/profile";
import {
  HtmlIcon, JsIcon, TypeScriptIcon, ReactIcon, NextIcon, TailwindIcon,
  JavaIcon, SpringIcon, SpringSecurityIcon, JwtIcon,
  PostgresIcon, SupabaseIcon, VitestIcon, GitIcon, LinuxIcon,
} from "./tech/techicons";
import Section from "./ui/Section";

// Fuentes: repositorios de los proyectos y CV.
const GROUPS = [
  {
    id: "frontend",
    title: { es: "Front-end", en: "Front end" },
    items: [
      { name: "React", Icon: ReactIcon },
      { name: "Next.js", Icon: NextIcon },
      { name: "TypeScript", Icon: TypeScriptIcon },
      { name: "JavaScript", Icon: JsIcon },
      { name: "Tailwind CSS", Icon: TailwindIcon },
      { name: { es: "HTML y CSS", en: "HTML and CSS" }, Icon: HtmlIcon },
    ],
  },
  {
    id: "backend",
    title: { es: "Back-end", en: "Back end" },
    items: [
      { name: "Java", Icon: JavaIcon },
      { name: "Spring Boot", Icon: SpringIcon },
      { name: "Spring Security", Icon: SpringSecurityIcon },
      { name: "JWT", Icon: JwtIcon },
      { name: "Python" },
      { name: "FastAPI" },
      { name: { es: "APIs REST", en: "REST APIs" } },
      { name: { es: "C y C++", en: "C and C++" } },
    ],
  },
  {
    id: "data",
    title: { es: "Datos e IA", en: "Data and AI" },
    items: [
      { name: "PostgreSQL", Icon: PostgresIcon },
      { name: "Supabase", Icon: SupabaseIcon },
      { name: "MySQL" },
      { name: "SQL Server" },
      { name: "SQLite" },
      { name: "scikit-learn" },
      { name: "Keras" },
      { name: { es: "Inteligencia de negocios", en: "Business intelligence" } },
    ],
  },
  {
    id: "tools",
    title: { es: "Herramientas y método", en: "Tools and method" },
    items: [
      { name: { es: "Git y GitHub", en: "Git and GitHub" }, Icon: GitIcon },
      { name: "Linux", Icon: LinuxIcon },
      { name: "Vitest", Icon: VitestIcon },
      { name: "Scrum" },
      { name: "Jira" },
      { name: "UML" },
    ],
  },
];

export default function Skills() {
  const { tr } = useLang();
  return (
    <Section id="habilidades" title={tr("Habilidades", "Skills")}>
      <div className="space-y-8">
        {GROUPS.map((g) => (
          <div key={g.id} className="grid gap-3 md:grid-cols-[11rem,1fr] md:gap-8">
            <h3 className="pt-2 text-lg font-semibold">{tr(g.title)}</h3>
            {/* Sillares: cada habilidad es un bloque del mismo muro */}
            <ul className="flex flex-wrap gap-1" aria-label={tr(g.title)}>
              {g.items.map(({ name, Icon }) => (
                <li
                  key={tr(name)}
                  className="flex h-12 grow items-center justify-center gap-2 bg-ink-200 px-4 text-ink-900 dark:bg-ink-800 dark:text-ink-50"
                >
                  {Icon && <Icon className="h-5 w-5" />}
                  {tr(name)}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="grid gap-3 md:grid-cols-[11rem,1fr] md:gap-8">
          <h3 className="text-lg font-semibold">{tr("Idiomas", "Languages")}</h3>
          <dl className="grid gap-6 sm:grid-cols-2">
            {languages.map((l) => (
              <div key={l.id}>
                <dt className="text-lg font-semibold">{tr(l.name)}</dt>
                <dd className="text-ink-700 dark:text-ink-300">{tr(l.level)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
