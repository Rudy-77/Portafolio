import Button from "./Button/Button";
import CaseStudy from "./CaseStudy";
import SpotlightCard from "./ui/SpotlightCard";
import Reveal from "./ui/Reveal";
import { useLang } from "../context/LanguageContext";

export default function ProjectCard({ project: p, delay = 0 }) {
  const { tr } = useLang();

  return (
    <Reveal as="li" delay={delay} className="list-none">
      <SpotlightCard as="article" className="h-full" aria-labelledby={`${p.id}-title`}>
        <div className="p-5 sm:p-6">
          {p.image && (
            <img
              src={p.image}
              alt={tr(p.imageAlt)}
              loading="lazy"
              className="mb-4 aspect-video w-full rounded-xl border border-slate-200 object-cover object-top dark:border-slate-800"
            />
          )}

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-slate-300 px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:text-slate-300">
              {p.year}
            </span>
            <span className="text-slate-600 dark:text-slate-400">{tr(p.context)}</span>
            {p.award && (
              <span className="rounded-full border border-amber-400 bg-amber-100 px-2.5 py-1 font-medium text-amber-950 dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-200">
                <span aria-hidden="true">🏆 </span>
                {tr(p.award)}
              </span>
            )}
          </div>

          <h3 id={`${p.id}-title`} className="mt-3 text-xl font-semibold tracking-tight">
            {p.title}
          </h3>
          {p.team && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tr(p.team)}</p>}
          <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">{tr(p.summary)}</p>

          <dl className="mt-4 grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
            <dt className="text-slate-600 dark:text-slate-400">{tr("Mi rol", "My role")}</dt>
            <dd className="font-medium">{tr(p.role)}</dd>
            {p.commits != null && (
              <>
                <dt className="text-slate-600 dark:text-slate-400">{tr("Commits propios", "My commits")}</dt>
                <dd className="font-medium">{p.commits}</dd>
              </>
            )}
          </dl>

          <ul className="mt-4 flex flex-wrap gap-2 text-xs" aria-label={tr("Tecnologías", "Technologies")}>
            {p.stack.map((t) => (
              <li key={t} className="rounded-full border border-slate-300 px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:text-slate-300">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            {p.demo && (
              <Button variant="primary" size="sm" href={p.demo} target="_blank" rel="noreferrer">
                Demo
              </Button>
            )}
            {p.code && (
              <Button size="sm" href={p.code} target="_blank" rel="noreferrer">
                {tr("Código", "Code")}
              </Button>
            )}
          </div>

          <CaseStudy project={p} />
        </div>
      </SpotlightCard>
    </Reveal>
  );
}
