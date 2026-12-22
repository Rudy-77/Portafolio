import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import { languages } from "../data/profile";
import { skillAreas, skillProjects } from "../data/skills";
import * as M from "motion/react-m";
import { ICONS } from "./tech/icons";
import Card from "./fx/Card";
import Reveal from "./fx/Reveal";
import Section from "./ui/Section";

const chip = "relative z-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ";
const chipOn = "text-white dark:text-ink-950";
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
      <div role="group" aria-label={tr("Filtrar por proyecto", "Filter by project")} className="flex flex-wrap justify-center gap-2">
        {options.map((o) => (
          <button
            key={o.id ?? "todo"}
            type="button"
            aria-pressed={project === o.id}
            onClick={() => setProject(o.id)}
            className={chip + (project === o.id ? chipOn : chipOff)}
          >
            {project === o.id && (
              <M.span
                layoutId="proyecto-activo"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-ink-900 dark:bg-cantera-300"
              />
            )}
            {tr(o.name)}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {tr(`${count} tecnologías`, `${count} technologies`)}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skillAreas.map((a, n) => (
          <Reveal key={a.id} delay={(n % 2) * 0.12}>
            <Card className="h-full p-6 sm:p-8">
              <h3 className="display text-2xl">{tr(a.title)}</h3>
              <M.ul
                className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
                initial="off"
                whileInView="on"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ staggerChildren: 0.06, delayChildren: 0.2 }}
              >
                {a.items.map((s) => {
                  const Icon = ICONS[s.icon];
                  const name = tr(s.name);
                  const on = used(s);
                  return (
                    <M.li
                      key={s.name.es ?? s.name}
                      variants={{ off: { opacity: 0, scale: 0.6, y: 20 }, on: { opacity: 1, scale: 1, y: 0 } }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    >
                      <div
                        className={
                          "group flex h-full flex-col items-center justify-center gap-2.5 rounded-2xl border px-2 py-4 text-center text-sm font-semibold leading-tight transition duration-500 " +
                          (on
                            ? project
                              ? "border-cantera-600 bg-cantera-100 shadow-[0_0_28px_-6px_rgb(238_169_157/0.8)] dark:border-cantera-300 dark:bg-cantera-300/15"
                              : "border-ink-200 bg-ink-50 hover:-translate-y-1 hover:border-cantera-500 dark:border-ink-800 dark:bg-ink-950/60 dark:hover:border-cantera-300"
                            : "scale-95 border-transparent opacity-25 grayscale")
                        }
                      >
                        <span className="flex h-9 items-center transition-transform duration-300 group-hover:scale-125">
                          {Icon ? (
                            <Icon className="h-8 w-8" />
                          ) : (
                            <span aria-hidden="true" className="display text-2xl text-cantera-700 dark:text-cantera-300">{name.slice(0, 2)}</span>
                          )}
                        </span>
                        <span>{name}</span>
                        {!on && <span className="sr-only">{tr("(no en este proyecto)", "(not in this project)")}</span>}
                      </div>
                    </M.li>
                  );
                })}
              </M.ul>
            </Card>
          </Reveal>
        ))}
      </div>

      <h3 className="sr-only">{tr("Idiomas", "Languages")}</h3>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {languages.map((l, i) => (
          <Reveal as="li" key={l.id} delay={i * 0.12}>
            <Card className="h-full p-6 sm:p-8">
              <p className="display text-2xl">{tr(l.name)}</p>
              <p className="mt-1 text-ink-700 dark:text-ink-300">{tr(l.level)}</p>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
