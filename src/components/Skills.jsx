import { useLang } from "../context/LanguageContext";
import TechBadge from "./tech/techbadge";
import {
  HtmlIcon, CssIcon, JsIcon, TypeScriptIcon, ReactIcon, NextIcon, TailwindIcon,
  JavaIcon, SpringIcon, SpringSecurityIcon, JwtIcon,
  PostgresIcon, SupabaseIcon, VitestIcon, GitIcon, LinuxIcon,
} from "./tech/techicons";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

const GROUPS = [
  {
    id: "frontend",
    title: { es: "Front-end", en: "Front end" },
    items: [
      { name: "Next.js", Icon: NextIcon },
      { name: "React", Icon: ReactIcon },
      { name: "TypeScript", Icon: TypeScriptIcon },
      { name: "JavaScript", Icon: JsIcon },
      { name: "Tailwind CSS", Icon: TailwindIcon },
      { name: "HTML", Icon: HtmlIcon },
      { name: "CSS", Icon: CssIcon },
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
    ],
  },
  {
    id: "data-tools",
    title: { es: "Datos y herramientas", en: "Data and tools" },
    items: [
      { name: "PostgreSQL", Icon: PostgresIcon },
      { name: "Supabase", Icon: SupabaseIcon },
      { name: "Vitest", Icon: VitestIcon },
      { name: "Git/GitHub", Icon: GitIcon },
      { name: "Linux", Icon: LinuxIcon },
    ],
  },
];

export default function Skills() {
  const { tr } = useLang();
  return (
    <Section id="habilidades" title={tr("Habilidades", "Skills")}>
      <div className="space-y-8">
        {GROUPS.map((g, i) => (
          <Reveal key={g.id} delay={i * 60}>
            <h3 className="font-semibold">{tr(g.title)}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" aria-label={tr(g.title)}>
              {g.items.map((t) => (
                <li key={t.name}>
                  <TechBadge name={t.name} Icon={t.Icon} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
