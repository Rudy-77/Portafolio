import { useLang } from "../context/LanguageContext";
import { contacts } from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

export default function Contact() {
  const { tr } = useLang();
  return (
    <Section
      id="contacto"
      title={tr("Contacto", "Contact")}
      intro={tr("Escríbeme si tu equipo busca residentes de desarrollo web y de software.", "Write to me if your team is looking for web and software residents.")}
    >
      <ul className="max-w-md space-y-3">
        {contacts.map((c, i) => {
          const external = c.href.startsWith("http");
          return (
            <Reveal as="li" key={c.id} delay={i * 60}>
              <SpotlightCard
                as="a"
                href={c.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="flex items-center gap-3 p-3 transition-colors hover:border-cantera-700 dark:hover:border-cantera-300"
              >
                <img src={c.icon} alt="" className="h-6 w-6 rounded bg-white p-[2px]" />
                <span className="flex flex-col">
                  <span className="font-medium">{tr(c.name)}</span>
                  <span className="text-sm text-ink-600 dark:text-ink-400">{tr(c.label)}</span>
                </span>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
