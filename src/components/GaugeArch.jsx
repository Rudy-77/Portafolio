import * as M from "motion/react-m";
import CountUp from "./fx/CountUp";
import { voussoirs } from "../lib/masonry";

const COUNT = 25;
const ring = voussoirs({ cx: 150, cy: 150, r: 104, thickness: 30, count: COUNT, seed: 4 });

// Promedio como arco de cantera: se colocan tantas dovelas como puntos sobre 100.
export default function GaugeArch({ value, label }) {
  const filled = Math.round((Number(value) / 100) * COUNT);
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <svg viewBox="4 4 292 150" aria-hidden="true" className="block h-auto w-full overflow-visible">
        {ring.map((v, i) => (
          <g key={i}>
            <path d={v.d} className="fill-ink-200 dark:fill-ink-800" />
            {i < filled && (
              <M.path
                d={v.d}
                fill={v.fill}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: 0.3 + i * 0.055 }}
              />
            )}
          </g>
        ))}
      </svg>
      <p className="absolute inset-x-0 bottom-0 text-center">
        <span className="display block text-7xl leading-none text-cantera-700 dark:text-cantera-300"><CountUp value={value} /></span>
        <span className="mt-1 block text-sm text-ink-700 dark:text-ink-300">{label}</span>
      </p>
    </div>
  );
}
