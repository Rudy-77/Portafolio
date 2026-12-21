import { useLang } from "../context/LanguageContext";
import TechBadge from "./tech/techbadge";
import { HtmlIcon, CssIcon, JsIcon, ReactIcon, NextIcon, TailwindIcon, GitIcon, PostgresIcon, SpringIcon } from "./tech/techicons";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

const tecnologias = [
  { name: "HTML", Icon: HtmlIcon },
  { name: "CSS", Icon: CssIcon },
  { name: "JavaScript", Icon: JsIcon },
  { name: "React", Icon: ReactIcon },
  { name: "Next.js", Icon: NextIcon },
  { name: "Tailwind CSS", Icon: TailwindIcon },
  { name: "Git/GitHub", Icon: GitIcon },
  { name: "PostgreSQL", Icon: PostgresIcon },
  { name: "Spring Boot", Icon: SpringIcon },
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
