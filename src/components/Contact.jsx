import { useState } from "react";
import Button from "./Button/Button";
import Section from "./ui/Section";
import { useLang } from "../context/LanguageContext";
import { contacts } from "../data/profile";

function CopyButton({ text }) {
  const { tr } = useLang();
  const [state, setState] = useState("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2000);
  };
  const label = {
    idle: tr("Copiar", "Copy"),
    done: tr("Copiado", "Copied"),
    error: tr("No se pudo copiar", "Couldn't copy"),
  }[state];
  return (
    <Button size="sm" onClick={copy} aria-label={state === "idle" ? tr(`Copiar ${text}`, `Copy ${text}`) : label}>
      <span aria-live="polite">{label}</span>
    </Button>
  );
}

export default function Contact() {
  const { tr } = useLang();
  const mails = contacts.filter((c) => c.href.startsWith("mailto:"));
  const links = contacts.filter((c) => !c.href.startsWith("mailto:"));
  return (
    <Section
      id="contacto"
      className="pb-20 pt-16 md:pt-24"
      title={tr("¿Tu equipo busca residente?", "Is your team looking for a resident?")}
      intro={tr(
        "Escríbeme y cuéntame en qué trabajan. Estoy en Morelia y puedo trasladarme a Querétaro, Celaya o Guadalajara.",
        "Write to me and tell me what you're working on. I'm in Morelia and can relocate to Querétaro, Celaya or Guadalajara."
      )}
    >
      <ul className="space-y-4">
        {mails.map((c, i) => (
          <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={c.href}
              className={`break-all underline decoration-cantera-300 decoration-4 underline-offset-8 hover:decoration-cantera-500 ${
                i === 0 ? "display text-3xl md:text-5xl" : "text-xl"
              }`}
            >
              {tr(c.label)}
            </a>
            <CopyButton text={c.label} />
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        {links.map((c) => (
          <Button key={c.id} href={c.href} target="_blank" rel="noreferrer">
            {tr(c.name)}
          </Button>
        ))}
      </div>
    </Section>
  );
}
