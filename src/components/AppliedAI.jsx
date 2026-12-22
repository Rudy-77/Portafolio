import Gallery from "./Gallery";
import { Stack } from "./ProjectParts";
import Card from "./fx/Card";
import CountUp from "./fx/CountUp";
import NeuralNet from "./fx/NeuralNet";
import Reveal from "./fx/Reveal";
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
      <Reveal as="article" from="zoom">
        <Card className="overflow-hidden">
          <div className="grid items-center lg:grid-cols-[1.1fr,1fr]">
            <div className="p-6 sm:p-10">
              <h3 className="display text-4xl md:text-5xl">{lead.title}</h3>
              <p className="mt-2 text-ink-600 dark:text-ink-400">{tr("Proyecto del Tecnológico de Morelia", "Tecnológico de Morelia project")}, {tr(lead.date)}</p>
              <p className="mb-5 mt-4 text-lg leading-relaxed">{tr(lead.summary)}</p>
              <Stack items={lead.stack} />
            </div>
            <div className="p-6 sm:p-10 lg:pl-0">
              <NeuralNet className="h-auto w-full" />
            </div>
          </div>
          <dl className="grid border-t border-ink-200 dark:border-ink-800 sm:grid-cols-2">
            {lead.facts.map((f) => (
              <div key={f.label.es} className="flex items-center gap-4 px-6 py-5 sm:px-10">
                <dt className="max-w-[14rem] leading-snug text-ink-700 dark:text-ink-300">{tr(f.label)}</dt>
                <dd className="display order-first text-5xl leading-none text-cantera-700 dark:text-cantera-300"><CountUp value={tr(f.value)} /></dd>
              </div>
            ))}
          </dl>
        </Card>
      </Reveal>

      <ul className="mt-8 grid gap-8 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal as="li" key={it.id} delay={(i % 2) * 0.12} className={it.shots ? "" : "md:col-span-2"}>
            <Card className="h-full overflow-hidden">
            {it.shots && (
              <div className="bg-[radial-gradient(90%_80%_at_50%_40%,rgb(201_102_90/0.3),rgb(201_102_90/0.06)_75%)] px-6 pb-6 pt-14 sm:px-10">
                <Gallery demo={it.demo} shots={it.shots} name={tr(it.title)} />
              </div>
            )}
            <div className="p-6 sm:p-8">
            <h3 className="display text-2xl">{tr(it.title)}</h3>
            <p className="mt-2 max-w-prose text-ink-700 dark:text-ink-300">{tr(it.text)}</p>
            {it.link && (
              <a
                href={it.link.href}
                {...(it.link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="mt-3 inline-block font-semibold text-cantera-800 underline underline-offset-4 dark:text-cantera-300"
              >
                {tr(it.link.label)}
              </a>
            )}
            </div>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
