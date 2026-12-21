import { useLang } from "../context/LanguageContext";
import { education } from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

export default function Education() {
  const { tr } = useLang();
  return (
    <Section id="formacion" title={tr("Formación", "Education")}>
      <Reveal>
        <SpotlightCard className="p-5 max-w-xl">
          <h3 className="font-semibold">{tr(education.degree)}</h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{tr(education.school)}</p>
          {/* TODO(paulo): agrega semestre o periodo. */}
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            {tr(
              "Residencia profesional: 11 ene – 11 jun 2027, desarrollo web y de software.",
              "Professional residency: Jan 11 – Jun 11, 2027, web and software development."
            )}
          </p>
        </SpotlightCard>
      </Reveal>
    </Section>
  );
}
