import { ICONS } from "./tech/icons";

const RING = ["react", "ts", "spring", "postgres", "next", "supabase", "java", "tailwind"];

// Tecnologías que giran alrededor del arco del retrato y pasan por detrás de él.
export default function Orbit() {
  return (
    <div aria-hidden="true" className="absolute left-1/2 top-[42.1%] aspect-square w-[134%] -translate-x-1/2 -translate-y-1/2">
      <div className="absolute inset-0 rounded-full border border-dashed border-cantera-400/50 dark:border-cantera-300/30" />
      <div className="absolute inset-[-9%] rounded-full border border-ink-300/60 dark:border-ink-700/50" />
      <div className="orbit absolute inset-0">
        {RING.map((id, i) => {
          const Icon = ICONS[id];
          const a = (i / RING.length) * Math.PI * 2;
          return (
            <span
              key={id}
              className="absolute -ml-5 -mt-5 sm:-ml-6 sm:-mt-6"
              style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
            >
              <span className="orbit-item flex h-10 w-10 items-center justify-center rounded-2xl border border-ink-200 bg-white shadow-lg shadow-ink-900/10 dark:border-ink-700 dark:bg-ink-900 dark:shadow-black/40 sm:h-12 sm:w-12">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
