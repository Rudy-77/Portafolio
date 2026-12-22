import Button from "./Button/Button";
import { useLang } from "../context/LanguageContext";

export function Stack({ items }) {
  const { tr } = useLang();
  return (
    <ul className="flex flex-wrap gap-1.5 text-sm" aria-label={tr("Tecnologías", "Technologies")}>
      {items.map((t) => (
        <li key={t} className="rounded bg-ink-200 px-2 py-0.5 text-ink-800 dark:bg-ink-800 dark:text-ink-100">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project: p }) {
  const { tr } = useLang();
  if (!p.demo && !p.code) return null;
  const name = tr(p.title);
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {p.demo && (
        <Button variant="primary" href={p.demo} target="_blank" rel="noreferrer" aria-label={tr(`Ver demo de ${name}`, `View ${name} demo`)}>
          {tr("Ver demo", "View demo")}
        </Button>
      )}
      {p.code && (
        <Button href={p.code} target="_blank" rel="noreferrer" aria-label={tr(`Ver código de ${name}`, `View ${name} code`)}>
          {tr("Ver código", "View code")}
        </Button>
      )}
    </div>
  );
}
