import * as M from "motion/react-m";
import { Bay } from "./Aqueduct";
import CountUp from "./fx/CountUp";
import { useLang } from "../context/LanguageContext";
import { highlights } from "../data/profile";

const bayWidth = "w-[min(50vw,250px)]";

// Tramos vacíos que continúan el acueducto hasta los bordes de la pantalla.
function Extension({ side, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute top-0 hidden sm:flex ${side === "left" ? "right-full" : "left-full"} ${className}`}
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={`${bayWidth} shrink-0`}>
          <Bay index={i} />
        </div>
      ))}
    </div>
  );
}

// El acueducto: cada vano muestra un dato. Dos niveles en pantallas chicas, uno solo en anchas.
export default function Arcade() {
  const { tr } = useLang();
  return (
    <div className="relative overflow-hidden">
      <ul className="mx-auto grid w-max grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => {
          const delay = 0.3 + i * 0.12;
          return (
            <li key={h.id} className={`relative ${bayWidth}`}>
              {i % 2 === 0 && <Extension side="left" className={i === 2 ? "lg:hidden" : ""} />}
              <Bay index={i} delay={delay} />
              {i % 2 === 1 && <Extension side="right" className={i === 1 ? "lg:hidden" : ""} />}
              <M.div
                className="absolute inset-x-[14%] top-[36%] pr-[5%] text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: delay + 0.8 }}
              >
                <p className="display text-4xl text-cantera-700 dark:text-cantera-300 sm:text-5xl"><CountUp value={tr(h.value)} delay={delay + 0.6} /></p>
                <p className="mt-2 px-1.5 text-balance text-xs leading-snug text-ink-700 dark:text-ink-200 sm:text-sm">{tr(h.label)}</p>
              </M.div>
            </li>
          );
        })}
      </ul>
      <span aria-hidden="true" className="channel" />
    </div>
  );
}
