import Gallery from "./Gallery";
import { Stack } from "./ProjectParts";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { applied } from "../data/profile";

export default function AppliedAI() {
  const { tr } = useLang();
  const { lead, items } = applied;
  return (
    <Section
      id="ia"
      title={tr("IA aplicada", "Applied AI")}
      intro={tr(
        "Modelos puestos dentro de aplicaciones que alguien puede usar, con sus límites a la vista.",
        "Models placed inside applications someone can use, with their limits in plain view."
      )}
    >
      <article className="grid gap-8 bg-cantera-300 p-6 text-ink-950 sm:p-10 md:grid-cols-[3fr,2fr] md:gap-12">
        <div>
          <h3 className="display text-3xl md:text-4xl">{lead.title}</h3>
          <p className="mt-1">{tr("Proyecto del Tecnológico de Morelia", "Tecnológico de Morelia project")}, {tr(lead.date)}</p>
          <p className="mb-5 mt-4 text-lg leading-relaxed">{tr(lead.summary)}</p>
          <Stack items={lead.stack} />
        </div>
        <dl className="flex flex-col justify-center gap-6">
          {lead.facts.map((f) => (
            <div key={f.label.es} className="flex flex-col-reverse">
              <dt className="max-w-[16rem]">{tr(f.label)}</dt>
              <dd className="display text-5xl">{tr(f.value)}</dd>
            </div>
          ))}
        </dl>
      </article>

      <ul className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {items.map((it) => (
          <li key={it.id} className={it.shots ? "md:col-start-2 md:row-span-2 md:row-start-1" : ""}>
            {it.shots && <div className="mb-5"><Gallery shots={it.shots} name={tr(it.title)} /></div>}
            <h3 className="text-xl font-semibold">{tr(it.title)}</h3>
            <p className="mt-2 text-ink-700 dark:text-ink-300">{tr(it.text)}</p>
            {it.link && (
              <a
                href={it.link.href}
                {...(it.link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="mt-3 inline-block font-semibold text-cantera-800 underline underline-offset-4 dark:text-cantera-300"
              >
                {tr(it.link.label)}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
