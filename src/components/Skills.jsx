import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import { languages } from "../data/profile";
import { skillAreas, skillProjects } from "../data/skills";
import {
  HtmlIcon, JsIcon, TypeScriptIcon, ReactIcon, NextIcon, TailwindIcon,
  JavaIcon, SpringIcon, SpringSecurityIcon, JwtIcon,
  PostgresIcon, SupabaseIcon, VitestIcon, GitIcon, LinuxIcon,
} from "./tech/techicons";
import Section from "./ui/Section";

const ICONS = {
  html: HtmlIcon, js: JsIcon, ts: TypeScriptIcon, react: ReactIcon, next: NextIcon, tailwind: TailwindIcon,
  java: JavaIcon, spring: SpringIcon, security: SpringSecurityIcon, jwt: JwtIcon,
  postgres: PostgresIcon, supabase: SupabaseIcon, vitest: VitestIcon, git: GitIcon, linux: LinuxIcon,
};

const chip = "rounded-full px-4 py-2 text-sm font-medium transition-colors ";
const chipOn = "bg-ink-900 text-white dark:bg-cantera-300 dark:text-ink-950";
const chipOff = "bg-ink-200 text-ink-800 hover:bg-ink-300 dark:bg-ink-800 dark:text-ink-100 dark:hover:bg-ink-700";

export default function Skills() {
  const { tr } = useLang();
  const [project, setProject] = useState(null);
  const options = [{ id: null, name: { es: "Todo", en: "All" } }, ...skillProjects];
  const used = (skill) => !project || skill.in.includes(project);
  const count = skillAreas.flatMap((a) => a.items).filter(used).length;

  return (
    <Section
      id="habilidades"
      title={tr("Habilidades", "Skills")}
      intro={tr("Elige un proyecto para ver con qué está hecho.", "Pick a project to see what it's built with.")}
    >
      <div role="group" aria-label={tr("Filtrar por proyecto", "Filter by project")} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id ?? "todo"}
            type="button"
            aria-pressed={project === o.id}
            onClick={() => setProject(o.id)}
            className={chip + (project === o.id ? chipOn : chipOff)}
          >
            {tr(o.name)}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {tr(`${count} tecnologías`, `${count} technologies`)}
      </p>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {skillAreas.map((a) => (
          <div key={a.id}>
            <h3 className="text-cantera-800 dark:text-cantera-300">{tr(a.title)}</h3>
            <ul className="mt-4 space-y-3">
              {a.items.map((s) => {
                const Icon = ICONS[s.icon];
                const on = used(s);
                return (
                  <li
                    key={tr(s.name)}
                    className={
                      "flex items-center gap-2.5 text-lg font-semibold leading-tight transition-[opacity,transform] duration-300 sm:text-xl " +
                      (on ? (project ? "translate-x-1" : "") : "opacity-25")
                    }
                  >
                    {Icon && <Icon className="h-6 w-6 shrink-0" />}
                    <span>{tr(s.name)}</span>
                    {!on && <span className="sr-only">{tr("(no en este proyecto)", "(not in this project)")}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="display text-2xl">{tr("Idiomas", "Languages")}</h3>
        <dl className="mt-4 grid gap-6 sm:grid-cols-2">
          {languages.map((l) => (
            <div key={l.id}>
              <dt className="text-xl font-semibold">{tr(l.name)}</dt>
              <dd className="text-ink-700 dark:text-ink-300">{tr(l.level)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
