import { useId, useState } from "react";
import { useLang } from "../context/LanguageContext";

export default function CaseStudy({ project }) {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const c = project.case;

  const rows = [
    { key: "problem", label: tr("Problema", "Problem"), text: c.problem },
    { key: "contribution", label: tr("Mi contribución", "My contribution"), text: c.contribution },
    { key: "result", label: tr("Resultado", "Result"), text: c.result },
  ];

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold text-cantera-800 hover:underline dark:text-cantera-300"
      >
        {open ? tr("Ocultar caso de estudio", "Hide case study") : tr("Ver caso de estudio", "View case study")}
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={"h-4 w-4 transition-transform " + (open ? "rotate-180" : "")}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div id={panelId} role="region" aria-label={tr(`Caso de estudio: ${project.title}`, `Case study: ${project.title}`)} className="mt-3 space-y-4 text-sm">
          {rows.map((r) => (
            <div key={r.key}>
              <h4 className="font-semibold">{r.label}</h4>
              <p className="mt-1 text-ink-700 dark:text-ink-300">{tr(r.text)}</p>
            </div>
          ))}
          <div className="rounded-xl border border-amber-400 bg-amber-100 p-3 text-amber-950 dark:border-amber-400/40 dark:bg-amber-400/10 dark:text-amber-100">
            <h4 className="font-semibold">
              {c.noteTitle ? tr(c.noteTitle) : tr("Nota: lo que hicieron mis compañeros", "Note: what my teammates did")}
            </h4>
            <p className="mt-1">{tr(c.note)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
