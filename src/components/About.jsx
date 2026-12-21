import { useRef } from "react";
import { useScroll } from "motion/react";
import * as M from "motion/react-m";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { residencyGoals, timeline } from "../data/profile";

function Timeline() {
  const { tr } = useLang();
  const ref = useRef(null);
  // El canal se llena conforme se recorre la trayectoria, como el agua del acueducto.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });

  return (
    <div>
      <h3 className="display text-2xl">{tr("Trayectoria", "Timeline")}</h3>
      <ol ref={ref} className="relative mt-6 space-y-6">
        <li aria-hidden="true" className="absolute bottom-2 left-0 top-2 !mt-0 w-3 bg-ink-200 dark:bg-ink-800">
          <M.div className="h-full w-full origin-top bg-cantera-300" style={{ scaleY: scrollYProgress }} />
        </li>
        {timeline.map((t) => (
          <li key={t.id} className="relative grid gap-x-5 pl-9 sm:grid-cols-[5.5rem,1fr]">
            <svg viewBox="0 0 20 16" aria-hidden="true" className="absolute -left-1 top-1 h-4 w-5">
              <path
                d="M1 1h18l-3 14H4z"
                strokeWidth="2"
                className={
                  t.win
                    ? "fill-amber-400 stroke-amber-700 dark:stroke-amber-200"
                    : t.next
                      ? "fill-ink-50 stroke-cantera-700 dark:fill-ink-950 dark:stroke-cantera-300"
                      : "fill-cantera-300 stroke-cantera-700 dark:stroke-cantera-100"
                }
              />
            </svg>
            <span className="text-ink-600 dark:text-ink-400">{tr(t.date)}</span>
            <div>
              <p className="font-semibold">{tr(t.title)}</p>
              {t.detail && <p className="text-ink-700 dark:text-ink-300">{tr(t.detail)}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function About() {
  const { tr } = useLang();
  const goals = residencyGoals.map((g) => tr(g));
  const list = `${goals.slice(0, -1).join(", ")} ${tr("y", "and")} ${goals.at(-1)}`;

  return (
    <Section id="sobre-mi" title={tr("Sobre mí", "About me")}>
      <div className="grid gap-14 md:grid-cols-2">
        <div className="space-y-5 text-lg leading-relaxed md:sticky md:top-28 md:self-start">
          <p className="text-2xl font-medium leading-snug">
            {tr(
              "Suelo encargarme de las pantallas, y paso al backend, a las pruebas o a los modelos cuando el proyecto lo pide.",
              "I usually take care of the screens, and move to the back end, testing or models when the project calls for it."
            )}
          </p>
          <p className="text-ink-700 dark:text-ink-300">
            {tr(
              "Curso el noveno semestre de Ingeniería en Sistemas Computacionales en Morelia, con especialidad en Tecnologías de Desarrollo de Software. He trabajado en movilidad urbana, salud, adopción de mascotas y facturación, casi siempre en equipo y dos veces hasta el primer lugar.",
              "I'm in my ninth semester of Computer Systems Engineering in Morelia, specializing in Software Development Technologies. I've worked on urban mobility, health, pet adoption and invoicing, almost always in a team and twice all the way to first place."
            )}
          </p>
          <p className="text-ink-700 dark:text-ink-300">
            {tr(
              `Busco una residencia profesional donde pueda aportar desde el inicio y aprender más de ${list}.`,
              `I'm looking for a professional residency where I can contribute from the start and learn more about ${list}.`
            )}
          </p>
        </div>
        <Timeline />
      </div>
    </Section>
  );
}
