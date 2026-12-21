import * as M from "motion/react-m";
import Gallery from "./Gallery";
import { useLang } from "../context/LanguageContext";
import { TONES } from "../lib/masonry";

// Ilustración de un proyecto destacado: su captura dentro de un arco o, si no hay captura,
// los pasos de su flujo como hiladas de piedra que se apilan al llegar a la pantalla.
export default function ProjectVisual({ project }) {
  const { tr } = useLang();

  if (project.shots) return <Gallery demo shots={project.shots} name={tr(project.title)} />;

  if (project.image) {
    return (
      <figure>
        <div className="mx-auto max-w-sm rounded-t-full bg-cantera-300 px-4 pt-4">
          <img
            src={project.image}
            alt={tr(project.imageAlt)}
            width="693"
            height="918"
            loading="lazy"
            className="aspect-[3/4] w-full rounded-t-full object-cover object-bottom"
          />
        </div>
        <figcaption className="mx-auto mt-2 max-w-sm text-xs text-ink-600 dark:text-ink-400">
          {tr("Captura de la demo. Mapa © Mapbox © OpenStreetMap.", "Demo screenshot. Map © Mapbox © OpenStreetMap.")}
        </figcaption>
      </figure>
    );
  }

  return (
    <M.ol
      aria-label={tr("Flujo de la aplicación", "Application flow")}
      className="mx-auto flex max-w-sm flex-col gap-1"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {project.flow.map((step, i) => (
        <M.li
          key={step.es}
          variants={{ hidden: { opacity: 0, y: -14 }, shown: { opacity: 1, y: 0 } }}
          className={`flex items-center gap-4 px-5 py-4 text-ink-950 ${i === 0 ? "rounded-t-3xl" : ""}`}
          style={{ backgroundColor: TONES[(i * 2 + (i > 2 ? 1 : 0)) % TONES.length] }}
        >
          <span aria-hidden="true" className="display w-5 text-2xl">{i + 1}</span>
          <span className="font-medium">{tr(step)}</span>
        </M.li>
      ))}
    </M.ol>
  );
}
