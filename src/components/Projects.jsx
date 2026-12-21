import { useLang } from "../context/LanguageContext";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import Section from "./ui/Section";

export default function Projects() {
  const { tr } = useLang();
  return (
    <Section
      id="proyectos"
      title={tr("Proyectos", "Projects")}
      intro={tr(
        "Cada caso de estudio incluye mi contribución y una nota honesta sobre lo que hicieron mis compañeros.",
        "Each case study includes my contribution and an honest note on what my teammates did."
      )}
    >
      <ul className="grid items-start gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 2) * 80} />
        ))}
      </ul>
    </Section>
  );
}
