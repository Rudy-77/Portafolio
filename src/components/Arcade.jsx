import * as M from "motion/react-m";
import { useLang } from "../context/LanguageContext";
import { highlights } from "../data/profile";

const opening = "arch h-60 origin-bottom bg-ink-50 dark:bg-ink-950 sm:h-64";
const ease = [0.22, 1, 0.36, 1];

// Vanos vacíos que continúan la arquería hasta los bordes en pantallas anchas.
function Sides({ side }) {
  return (
    <div aria-hidden="true" className={`absolute inset-y-0 hidden gap-5 pt-8 lg:flex ${side === "left" ? "right-full pr-5" : "left-full pl-5"}`}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`${opening} w-[230px] shrink-0`} />
      ))}
    </div>
  );
}

// Arquería de cantera: cada vano muestra un dato.
export default function Arcade() {
  const { tr } = useLang();
  return (
    <div className="relative overflow-hidden bg-cantera-300">
      <div className="relative mx-auto max-w-5xl px-4 sm:px-5 lg:px-0 lg:max-w-[980px]">
        <Sides side="left" />
        <ul className="-mb-px grid grid-cols-2 gap-x-4 gap-y-6 pt-6 sm:gap-x-5 md:grid-cols-4 md:pt-8">
          {highlights.map((h, i) => (
            <li key={h.id} className="relative">
              <M.div
                aria-hidden="true"
                className={opening}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.8, delay: 0.35 + i * 0.1, ease }}
              />
              <M.div
                className="absolute inset-x-0 bottom-0 top-16 px-4 text-center sm:top-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.85 + i * 0.1 }}
              >
                <p className="display text-4xl text-cantera-700 dark:text-cantera-300 sm:text-5xl">{tr(h.value)}</p>
                <p className="mx-auto mt-2 max-w-[11rem] text-sm leading-snug text-ink-700 dark:text-ink-200">{tr(h.label)}</p>
              </M.div>
            </li>
          ))}
        </ul>
        <Sides side="right" />
      </div>
    </div>
  );
}
