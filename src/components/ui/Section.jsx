import * as M from "motion/react-m";
import Reveal from "../fx/Reveal";

const EASE = [0.22, 1, 0.36, 1];
const ARCHES = [0, 1, 2, 3, 4].map((i) => `M${2 + i * 24} 22V13a10 10 0 0 1 20 0v9`);

// Título de sección: las palabras suben una a una y una pequeña arcada se dibuja debajo.
export default function Section({ id, title, intro, className = "py-20 md:py-32", children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={className}>
      <div className="text-center">
        <h2 id={`${id}-title`} className="display text-balance text-5xl leading-none md:text-7xl">
          {title.split(" ").map((word, i) => (
            <span key={`${word}-${i}`}>
              {i > 0 && " "}
              <M.span
                className="inline-block"
                initial={{ opacity: 0, y: "0.6em", filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.09, ease: EASE }}
              >
                {word}
              </M.span>
            </span>
          ))}
        </h2>
        <svg viewBox="0 0 120 24" aria-hidden="true" fill="none" strokeWidth="2.5" className="mx-auto mt-5 h-6 stroke-cantera-600 dark:stroke-cantera-300">
          {ARCHES.map((d, i) => (
            <M.path
              key={d}
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.13, ease: "easeInOut" }}
            />
          ))}
        </svg>
        {intro && (
          <Reveal as="p" delay={0.2} className="mx-auto mt-5 max-w-2xl text-balance text-lg text-ink-600 dark:text-ink-300">
            {intro}
          </Reveal>
        )}
      </div>
      <div className="mt-14 md:mt-20">{children}</div>
    </section>
  );
}
