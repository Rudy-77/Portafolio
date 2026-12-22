import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as M from "motion/react-m";
import Reveal from "./fx/Reveal";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { residencyGoals, timeline } from "../data/profile";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <M.span style={{ opacity }}>{children} </M.span>;
}

// Frase que se ilumina palabra por palabra conforme se lee.
function LitText({ text, className }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {still
        ? text
        : words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
    </p>
  );
}

function Timeline() {
  const { tr } = useLang();
  const ref = useRef(null);
  // El canal se llena conforme se recorre la trayectoria, como el agua del acueducto.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const head = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <div className="mt-24 md:mt-32">
      <h3 className="display text-center text-3xl md:text-4xl">{tr("Trayectoria", "Timeline")}</h3>
      <ol ref={ref} className="relative mt-12 space-y-6 md:space-y-0">
        <li aria-hidden="true" className="absolute inset-y-0 left-2 w-1 rounded-full bg-ink-200 dark:bg-ink-800 md:left-1/2 md:-ml-0.5">
          <M.div
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-cantera-600 via-cantera-300 to-amber-200"
            style={{ scaleY: scrollYProgress }}
          />
          <M.span
            className="absolute left-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full bg-amber-100 shadow-[0_0_24px_8px_rgb(255_197_143/0.65)]"
            style={{ top: head }}
          />
        </li>
        {timeline.map((t, i) => {
          const right = i % 2 === 1;
          return (
            <li key={t.id} className={`relative pl-10 md:-mb-6 md:w-1/2 md:pl-0 ${right ? "md:ml-auto md:pl-12" : "md:pr-12"}`}>
              <M.span
                aria-hidden="true"
                className={
                  "absolute left-1 top-7 h-3 w-3 rounded-full border-2 " +
                  (right ? "md:-left-1.5 " : "md:-right-1.5 md:left-auto ") +
                  (t.win ? "border-amber-600 bg-amber-300 dark:border-amber-200" : "border-cantera-700 bg-cantera-200 dark:border-cantera-100 dark:bg-cantera-500")
                }
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 14 }}
              />
              <Reveal
                from={right ? "right" : "left"}
                className={
                  "rounded-2xl border p-5 " +
                  (t.win
                    ? "border-amber-500/50 bg-amber-100/80 dark:border-amber-300/40 dark:bg-amber-300/10"
                    : t.next
                      ? "border-dashed border-cantera-600 bg-white/60 dark:border-cantera-300/70 dark:bg-transparent"
                      : "border-ink-200 bg-white/80 dark:border-ink-800 dark:bg-[#111940]/85")
                }
              >
                <p className={`text-sm font-semibold ${t.win ? "text-amber-800 dark:text-amber-300" : "text-cantera-800 dark:text-cantera-300"}`}>{tr(t.date)}</p>
                <p className="mt-1 text-lg font-semibold leading-snug">{tr(t.title)}</p>
                {t.detail && <p className="mt-1 text-ink-700 dark:text-ink-300">{tr(t.detail)}</p>}
              </Reveal>
            </li>
          );
        })}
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
      <LitText
        key={tr("es", "en")}
        className="display mx-auto max-w-4xl text-balance text-center text-3xl leading-tight md:text-5xl md:leading-[1.12]"
        text={tr(
          "Suelo encargarme de las pantallas, y paso al backend, a las pruebas o a los modelos cuando el proyecto lo pide.",
          "I usually take care of the screens, and move to the back end, testing or models when the project calls for it."
        )}
      />
      <div className="mx-auto mt-12 grid max-w-4xl gap-6 text-lg leading-relaxed text-ink-700 dark:text-ink-300 md:grid-cols-2 md:gap-12">
        <Reveal as="p" from="left">
          {tr(
            "Curso el noveno semestre de Ingeniería en Sistemas Computacionales en Morelia, con especialidad en Tecnologías de Desarrollo de Software. He trabajado en movilidad urbana, salud, adopción de mascotas y facturación, casi siempre en equipo y dos veces hasta el primer lugar.",
            "I'm in my ninth semester of Computer Systems Engineering in Morelia, specializing in Software Development Technologies. I've worked on urban mobility, health, pet adoption and invoicing, almost always in a team and twice all the way to first place."
          )}
        </Reveal>
        <Reveal as="p" from="right">
          {tr(
            `Busco una residencia profesional donde pueda aportar desde el inicio y aprender más de ${list}.`,
            `I'm looking for a professional residency where I can contribute from the start and learn more about ${list}.`
          )}
        </Reveal>
      </div>
      <Timeline />
    </Section>
  );
}
