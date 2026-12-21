import { useLang } from "../context/LanguageContext";
import TechBadge from "./tech/techbadge";
import {
  HtmlIcon, CssIcon, JsIcon, TypeScriptIcon, ReactIcon, NextIcon, TailwindIcon, JavaIcon, SpringIcon,
  SpringSecurityIcon, JwtIcon, PostgresIcon, SupabaseIcon, VitestIcon, GitIcon,
} from "./tech/techicons";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

const tecnologias = [
  { name: "HTML", Icon: HtmlIcon },
  { name: "CSS", Icon: CssIcon },
  { name: "JavaScript", Icon: JsIcon },
  { name: "TypeScript", Icon: TypeScriptIcon },
  { name: "React", Icon: ReactIcon },
  { name: "Next.js", Icon: NextIcon },
  { name: "Tailwind CSS", Icon: TailwindIcon },
  { name: "Java", Icon: JavaIcon },
  { name: "Spring Boot", Icon: SpringIcon },
  { name: "Spring Security", Icon: SpringSecurityIcon },
  { name: "JWT", Icon: JwtIcon },
  { name: "PostgreSQL", Icon: PostgresIcon },
  { name: "Supabase", Icon: SupabaseIcon },
  { name: "Vitest", Icon: VitestIcon },
  { name: "Git/GitHub", Icon: GitIcon },
];

export default function Skills() {
  const { tr } = useLang();
  return (
    <Section id="habilidades" title={tr("Habilidades", "Skills")}>
      <Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" aria-label={tr("Listado de tecnologías", "Technology list")}>
          {tecnologias.map((t) => (
            <li key={t.name}>
              <TechBadge name={t.name} Icon={t.Icon} />
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
