import GaugeArch from "./GaugeArch";
import Card from "./fx/Card";
import Reveal from "./fx/Reveal";
import Award from "./ui/Award";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { credentials, education } from "../data/profile";

export default function Education() {
  const { tr } = useLang();
  return (
    <Section id="formacion" title={tr("Formación y reconocimientos", "Education and awards")}>
      <Reveal from="zoom">
        <Card className="grid items-center gap-10 p-6 sm:p-10 md:grid-cols-[1.3fr,1fr]">
          <div>
            <h3 className="display text-3xl leading-tight md:text-4xl">{tr(education.degree)}</h3>
            <p className="mt-3 text-lg">{tr(education.specialty)}</p>
            <p className="text-ink-700 dark:text-ink-300">{tr(education.school)}</p>
            <p className="text-ink-700 dark:text-ink-300">{tr(education.status)}</p>
          </div>
          <GaugeArch value={education.average} label={tr("promedio general", "grade average")} />
        </Card>
      </Reveal>

      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {credentials.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.12}>
            <Card className={`flex h-full flex-col p-6 sm:p-7 ${c.win ? "!border-amber-500/50 dark:!border-amber-300/40" : ""}`}>
              {c.win && <div className="mb-3"><Award>{tr("1er lugar", "1st place")}</Award></div>}
              <h3 className="text-xl font-semibold leading-snug">{tr(c.title)}</h3>
              <p className="mt-2 text-ink-700 dark:text-ink-300">{tr(c.issuer)}</p>
              {c.note && <p className="mt-2 text-ink-700 dark:text-ink-300">{tr(c.note)}</p>}
              <div className="mt-auto pt-5">
                <p className="text-sm text-ink-600 dark:text-ink-400">{tr(c.date)}</p>
                {c.link && (
                  <a
                    href={c.link.href}
                    {...(c.link.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                    className="relative z-10 mt-2 inline-block font-semibold text-cantera-800 underline underline-offset-4 dark:text-cantera-300"
                  >
                    {tr(c.link.label)}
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
