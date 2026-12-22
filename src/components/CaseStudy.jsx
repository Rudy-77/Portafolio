import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as M from "motion/react-m";
import { useLang } from "../context/LanguageContext";

export default function CaseStudy({ project }) {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const c = project.case;
  if (!c) return null;

  const rows = [
    { key: "problem", label: tr("Problema", "Problem"), text: c.problem },
    { key: "contribution", label: tr("Mi contribución", "My contribution"), text: c.contribution },
    { key: "result", label: tr("Resultado", "Result"), text: c.result },
    {
      key: "note",
      label: c.noteTitle ? tr(c.noteTitle) : tr("Lo que hicieron mis compañeros", "What my teammates did"),
      text: c.note,
    },
  ];

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-lg py-1 font-semibold text-cantera-800 hover:underline dark:text-cantera-300"
      >
        {open ? tr("Ocultar caso de estudio", "Hide case study") : tr("Ver caso de estudio", "View case study")}
        <svg viewBox="0 0 24 24" aria-hidden="true" className={"h-4 w-4 transition-transform " + (open ? "rotate-180" : "")}>
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div id={panelId}>
        <AnimatePresence initial={false}>
          {open && (
            <M.div
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <dl className="mt-3 space-y-4 border-l-4 border-cantera-300 pl-5">
                {rows.map((r) => (
                  <div key={r.key}>
                    <dt className="font-semibold">{r.label}</dt>
                    <dd className="mt-1 max-w-prose text-ink-700 dark:text-ink-300">{tr(r.text)}</dd>
                  </div>
                ))}
              </dl>
            </M.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
