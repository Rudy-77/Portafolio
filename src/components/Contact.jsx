import { useState } from "react";
import Button from "./Button/Button";
import MoreliaClock from "./MoreliaClock";
import Card from "./fx/Card";
import Marquee from "./fx/Marquee";
import Reveal from "./fx/Reveal";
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
  const words = [tr("Front-end", "Front end"), tr("Back-end", "Back end"), tr("Trabajo en equipo", "Teamwork"), tr("Morelia", "Morelia")];
  return (
    <>
    <div aria-hidden="true" className="relative left-1/2 w-screen -translate-x-1/2 pt-10">
      <Marquee speed={36}>
        {words.map((w, i) => (
          <span key={w} className={`display flex items-center whitespace-nowrap text-6xl md:text-8xl ${i % 2 ? "outline-text" : "text-cantera-700 dark:text-cantera-300"}`}>
            {w}
            <svg viewBox="0 0 40 40" className="mx-10 h-10 w-10 fill-none stroke-amber-500 dark:stroke-amber-200" strokeWidth="5"><path d="M6 40V20a14 14 0 0 1 28 0v20" /></svg>
          </span>
        ))}
      </Marquee>
    </div>
    <Section
      id="contacto"
      className="pb-24 pt-16 md:pt-24"
      title={tr("¿Tu equipo busca residente?", "Is your team looking for a resident?")}
      intro={tr(
        "Escríbeme y cuéntame en qué trabajan. Estoy en Morelia y puedo trasladarme a Querétaro, Celaya o Guadalajara.",
        "Write to me and tell me what you're working on. I'm in Morelia and can relocate to Querétaro, Celaya or Guadalajara."
      )}
    >
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <Reveal from="left">
          <Card className="flex h-full flex-col justify-center overflow-hidden p-6 sm:p-10">
            <ul className="space-y-6">
              {mails.map((c, i) => (
                <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-3">
                  <a
                    href={c.href}
                    className={`break-all bg-gradient-to-r from-cantera-500 to-amber-400 bg-[length:0%_4px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 hover:bg-[length:100%_4px] ${
                      i === 0 ? "display text-3xl sm:text-4xl md:text-5xl" : "text-xl"
                    }`}
                  >
                    {tr(c.label)}
                  </a>
                  <CopyButton text={c.label} />
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button variant="primary" size="lg" href={mails[0].href}>{tr("Escríbeme", "Email me")}</Button>
            </div>
          </Card>
        </Reveal>
        <Reveal from="right">
          <Card className="flex h-full items-center justify-center p-6 sm:p-8"><MoreliaClock /></Card>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          {links.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.12}>
              <Card className="group overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                <a href={c.href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-3xl p-6 sm:p-8">
                  <span>
                    <span className="display block text-3xl">{tr(c.name)}</span>
                    <span className="mt-1 block text-ink-700 dark:text-ink-300">{tr(c.label)}</span>
                  </span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-9 w-9 shrink-0 text-cantera-700 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-cantera-300">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              </Card>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
    </>
  );
}
