import { useLang } from "../context/LanguageContext";
import { projects } from "../data/projects";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

// Orden pedido: ProjeXus (2025); CAAM, Kuni y Hackapony (2026).
// El período de cada proyecto va del primer al último commit propio.
const ORDER = ["projexus", "caam", "kuni", "rutasegura"];

export default function Timeline() {
  const { tr } = useLang();
  const items = ORDER.map((id) => projects.find((p) => p.id === id));
  const years = [...new Set(items.map((p) => p.year))];

  return (
    <Section
      id="trayectoria"
      title={tr("Trayectoria", "Timeline")}
      intro={tr("Proyectos de equipo, del más antiguo al más reciente.", "Team projects, from oldest to most recent.")}
    >
      <ol className="space-y-8 border-l-2 border-ink-300 pl-6 dark:border-ink-700">
        {years.map((y, yi) => (
          <Reveal as="li" key={y} delay={yi * 80} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-1 h-3 w-3 rounded-full bg-cantera-700 ring-4 ring-ink-50 dark:bg-cantera-300 dark:ring-ink-950"
            />
            <h3 className="text-lg font-semibold">{y}</h3>
            <ul className="mt-2 space-y-2">
              {items
                .filter((p) => p.year === y)
                .map((p) => (
                  <li key={p.id} className="text-sm">
                    <a href={`#${p.id}-title`} className="font-medium text-cantera-800 hover:underline dark:text-cantera-300">
                      {p.title}
                    </a>
                    <span className="text-ink-600 dark:text-ink-400"> · {tr(p.period)} — {tr(p.role)}</span>
                  </li>
                ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
