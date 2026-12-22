import CaseStudy from "./CaseStudy";
import { ProjectLinks, Stack } from "./ProjectParts";
import Gallery from "./Gallery";
import Card from "./fx/Card";
import CountUp from "./fx/CountUp";
import Reveal from "./fx/Reveal";
import Award from "./ui/Award";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { projects } from "../data/projects";

const featured = projects.filter((p) => p.featured);
// Los proyectos de la materia de IA están en la sección «IA aplicada».
const others = projects.filter((p) => !p.featured && p.id !== "ia");

// Escenario de las capturas, teñido con el color de cada proyecto.
function Stage({ project: p, className = "" }) {
  const { tr } = useLang();
  return (
    <div
      className={`relative flex flex-col justify-center overflow-hidden px-6 pb-6 pt-14 sm:px-10 ${className}`}
      style={{
        background: `radial-gradient(90% 80% at 50% 40%, rgb(${p.accent} / 0.38), rgb(${p.accent} / 0.08) 75%)`,
      }}
    >
      <Gallery demo={!p.phone} phone={p.phone} credit={p.credit} shots={p.shots} name={tr(p.title)} />
    </div>
  );
}

function Role({ project: p }) {
  const { tr } = useLang();
  return (
    <p className="mt-4">
      <span className="font-semibold">{tr("Mi parte:", "My part:")}</span> {tr(p.role)}
      {!p.stats && p.commits != null && tr(`, con ${p.commits} commits propios`, `, with ${p.commits} commits of my own`)}.
    </p>
  );
}

function Featured({ project: p, flip }) {
  const { tr } = useLang();
  return (
    <Reveal as="li" id={p.id} from="zoom">
      <Card className="grid overflow-hidden lg:grid-cols-[1.15fr,1fr]">
        <Stage project={p} className={flip ? "lg:order-2" : ""} />
        <div className="p-6 sm:p-10">
          {p.award && <Award>{tr(p.award)}, {tr(p.context)}</Award>}
          <h3 id={`${p.id}-title`} className="display mt-2 text-4xl leading-none md:text-5xl">{tr(p.title)}</h3>
          <p className="mt-3 text-ink-600 dark:text-ink-400">
            {[!p.award && tr(p.context), p.team && tr(p.team).replace(" · ", ", "), tr(p.period)].filter(Boolean).join(", ")}
          </p>
          <p className="mt-4 text-lg leading-relaxed">{tr(p.summary)}</p>
          <dl className="mt-6 grid grid-cols-3 gap-4">
            {p.stats.map((s) => (
              <div key={s.label.es} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm leading-snug text-ink-600 dark:text-ink-400">{tr(s.label)}</dt>
                <dd className="display text-3xl leading-none text-cantera-700 dark:text-cantera-300 sm:text-4xl"><CountUp value={s.value} /></dd>
              </div>
            ))}
          </dl>
          <Role project={p} />
          <div className="mt-5"><Stack items={p.stack} /></div>
          <ProjectLinks project={p} />
          <CaseStudy project={p} />
        </div>
      </Card>
    </Reveal>
  );
}

function Other({ project: p, index }) {
  const { tr } = useLang();
  return (
    <Reveal as="li" id={p.id} delay={(index % 2) * 0.12} className={p.shots ? "" : "md:col-span-2"}>
      <Card className="h-full overflow-hidden">
        {p.shots && <Stage project={p} />}
        <div className="p-6 sm:p-8">
          {p.award && <div className="mb-2"><Award>{tr(p.award)}</Award></div>}
          <h4 id={`${p.id}-title`} className="display text-3xl leading-tight">{tr(p.title)}</h4>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">{tr(p.context)}, {tr(p.period)}</p>
          <p className="mt-4 max-w-prose">{tr(p.summary)}</p>
          <Role project={p} />
          <div className="mt-5"><Stack items={p.stack} /></div>
          <ProjectLinks project={p} />
          <CaseStudy project={p} />
        </div>
      </Card>
    </Reveal>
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
      <ul className="space-y-10 md:space-y-16">
        {featured.map((p, i) => (
          <Featured key={p.id} project={p} flip={i % 2 === 1} />
        ))}
      </ul>
      <h3 className="display mb-8 mt-24 text-center text-3xl md:text-4xl">{tr("Otros proyectos", "Other projects")}</h3>
      <ul className="grid gap-8 md:grid-cols-2">
        {others.map((p, i) => (
          <Other key={p.id} project={p} index={i} />
        ))}
      </ul>
    </Section>
  );
}
