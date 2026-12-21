import CaseStudy from "./CaseStudy";
import { ProjectLinks, Stack } from "./ProjectParts";
import ProjectVisual from "./ProjectVisual";
import Award from "./ui/Award";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { projects } from "../data/projects";

const featured = projects.filter((p) => p.featured);
// Los proyectos de la materia de IA están en la sección «IA aplicada».
const others = projects.filter((p) => !p.featured && p.id !== "ia");

function Featured({ project: p, flip }) {
  const { tr } = useLang();
  return (
    <li id={p.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className={flip ? "md:order-2" : ""}>
        <ProjectVisual project={p} />
      </div>
      <div>
        {p.award && <Award>{tr(p.award)}, {tr(p.context)}</Award>}
        <h3 id={`${p.id}-title`} className="display mt-1 text-3xl md:text-4xl">{tr(p.title)}</h3>
        <p className="mt-1 text-ink-600 dark:text-ink-400">
          {[!p.award && tr(p.context), p.team && tr(p.team).replace(" · ", ", "), tr(p.period)].filter(Boolean).join(", ")}
        </p>
        <p className="mt-4 text-lg leading-relaxed">{tr(p.summary)}</p>
        <p className="mt-4">
          <span className="font-semibold">{tr("Mi parte:", "My part:")}</span> {tr(p.role)}
          {p.commits != null && tr(`, con ${p.commits} commits propios`, `, with ${p.commits} commits of my own`)}.
        </p>
        <div className="mt-5"><Stack items={p.stack} /></div>
        <ProjectLinks project={p} />
        <CaseStudy project={p} />
      </div>
    </li>
  );
}

function Other({ project: p }) {
  const { tr } = useLang();
  return (
    <li id={p.id} className="grid gap-4 border-t border-ink-300 py-8 dark:border-ink-800 md:grid-cols-[1fr,2fr] md:gap-10">
      <div>
        <h4 id={`${p.id}-title`} className="text-xl font-semibold leading-snug">{tr(p.title)}</h4>
        <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">{tr(p.context)}, {tr(p.period)}</p>
        {p.award && <div className="mt-2"><Award>{tr(p.award)}</Award></div>}
      </div>
      <div>
        <p className="max-w-prose">{tr(p.summary)}</p>
        <p className="mb-4 mt-3">
          <span className="font-semibold">{tr("Mi parte:", "My part:")}</span> {tr(p.role)}
          {p.commits != null && tr(`, con ${p.commits} commits propios`, `, with ${p.commits} commits of my own`)}.
        </p>
        <Stack items={p.stack} />
        <ProjectLinks project={p} />
        <CaseStudy project={p} />
      </div>
    </li>
  );
}

export default function Projects() {
  const { tr } = useLang();
  return (
    <Section
      id="proyectos"
      title={tr("Proyectos", "Projects")}
      intro={tr(
        "Casi todo lo he construido en equipo. En cada proyecto digo qué hice yo y qué hicieron mis compañeros.",
        "I've built almost everything in a team. For each project I say what I did and what my teammates did."
      )}
    >
      <ul className="space-y-20 md:space-y-28">
        {featured.map((p, i) => (
          <Featured key={p.id} project={p} flip={i % 2 === 1} />
        ))}
      </ul>
      <h3 className="display mb-6 mt-24 text-2xl md:text-3xl">{tr("Otros proyectos", "Other projects")}</h3>
      <ul className="border-b border-ink-300 dark:border-ink-800">
        {others.map((p) => (
          <Other key={p.id} project={p} />
        ))}
      </ul>
    </Section>
  );
}
