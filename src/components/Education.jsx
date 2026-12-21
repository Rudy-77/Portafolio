import Award from "./ui/Award";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { credentials, education } from "../data/profile";

export default function Education() {
  const { tr } = useLang();
  return (
    <Section id="formacion" title={tr("Formación y reconocimientos", "Education and awards")}>
      <div className="grid gap-6 sm:grid-cols-[1fr,auto] sm:items-end">
        <div>
          <h3 className="text-2xl font-semibold leading-snug">{tr(education.degree)}</h3>
          <p className="mt-2 text-lg">{tr(education.specialty)}</p>
          <p className="text-ink-700 dark:text-ink-300">{tr(education.school)}</p>
          <p className="text-ink-700 dark:text-ink-300">{tr(education.status)}</p>
        </div>
        <p className="flex items-baseline gap-3 sm:block sm:text-right">
          <span className="display block text-7xl leading-none text-cantera-700 dark:text-cantera-300">{education.average}</span>
          <span className="text-ink-700 dark:text-ink-300">{tr("promedio general", "grade average")}</span>
        </p>
      </div>

      <ul className="mt-12">
        {credentials.map((c) => (
          <li key={c.id} className="grid gap-2 border-t border-ink-300 py-6 dark:border-ink-800 md:grid-cols-[2fr,1fr] md:gap-10">
            <div>
              <h3 className="text-xl font-semibold leading-snug">{tr(c.title)}</h3>
              <p className="mt-1 text-ink-700 dark:text-ink-300">{tr(c.issuer)}</p>
              {c.note && <p className="mt-1 text-ink-700 dark:text-ink-300">{tr(c.note)}</p>}
            </div>
            <div className="md:text-right">
              {c.win && <Award>{tr("1er lugar", "1st place")}</Award>}
              <p className="text-ink-700 dark:text-ink-300">{tr(c.date)}</p>
              {c.link && (
                <a
                  href={c.link.href}
                  {...(c.link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="mt-1 inline-block font-semibold text-cantera-800 underline underline-offset-4 dark:text-cantera-300"
                >
                  {tr(c.link.label)}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
