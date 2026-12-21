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
          <p className="mt-1 text-sm text-ink-700 dark:text-ink-300">{tr(education.school)}</p>
          <p className="mt-3 text-sm text-ink-600 dark:text-ink-400">
            {tr(
              "Egreso estimado: 2027. Busco residencia profesional en desarrollo web y de software.",
              "Expected graduation: 2027. Looking for a professional residency in web and software development."
            )}
          </p>
        </SpotlightCard>
      </Reveal>
    </Section>
  );
}
