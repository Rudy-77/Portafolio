import { useLang } from "../context/LanguageContext";
import { growth } from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

function Column({ title, items, delay }) {
  const { tr } = useLang();
  return (
    <Reveal delay={delay} className="h-full">
      <SpotlightCard className="h-full p-5">
        <h3 className="font-semibold">{title}</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {items.map((it) => {
            const text = typeof it === "string" ? it : tr(it);
            return (
              <li key={text} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700 dark:bg-sky-300" />
                <span>{text}</span>
              </li>
            );
          })}
        </ul>
      </SpotlightCard>
    </Reveal>
  );
}

export default function Growth() {
  const { tr } = useLang();
  return (
    <Section
      id="crecimiento"
      title={tr("Siguiendo a crecer", "Still growing")}
      intro={tr(
        "Lo que ya uso, lo que estoy aprendiendo y lo que quiero aprender en la residencia.",
        "What I already use, what I'm learning, and what I want to learn during the residency."
      )}
    >
      {/* TODO(paulo): confirma o ajusta estas tres listas (src/data/profile.js). */}
      <div className="grid gap-4 md:grid-cols-3">
        <Column title={tr("Lo que ya uso", "What I already use")} items={growth.using} />
        <Column title={tr("Lo que estoy aprendiendo", "What I'm learning")} items={growth.learning} delay={80} />
        <Column title={tr("Lo que quiero aprender en la residencia", "What I want to learn in the residency")} items={growth.residency} delay={160} />
      </div>
    </Section>
  );
}
