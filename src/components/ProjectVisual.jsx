import Gallery from "./Gallery";
import { useLang } from "../context/LanguageContext";

// Ilustración de un proyecto destacado: galería de escritorio o captura de celular dentro de un arco.
export default function ProjectVisual({ project }) {
  const { tr } = useLang();

  if (project.shots) return <Gallery demo shots={project.shots} name={tr(project.title)} />;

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
      <figcaption className="mx-auto mt-2 max-w-sm text-sm text-ink-600 dark:text-ink-400">
        {tr("Captura de la demo. Mapa © Mapbox © OpenStreetMap.", "Demo screenshot. Map © Mapbox © OpenStreetMap.")}
      </figcaption>
    </figure>
  );
}
