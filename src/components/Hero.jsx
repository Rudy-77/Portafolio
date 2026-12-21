import Button from "./Button/Button";
import { useLang } from "../context/LanguageContext";
import { contacts } from "../data/profile";

// TODO(paulo): cuando agregues public/cv.pdf, cambia HAS_CV a true para mostrar «Descargar CV».
const HAS_CV = false;

export default function Hero() {
  const { tr } = useLang();
  const gh = contacts.find((c) => c.id === "github").href;
  const li = contacts.find((c) => c.id === "linkedin").href;
  const mail = contacts.find((c) => c.id === "email").href;

  return (
    <section id="hero" aria-labelledby="hero-title" className="pt-28 md:pt-36 pb-12 md:pb-16">
      <p className="text-sm font-medium text-sky-800 dark:text-sky-300">
        {tr(
          "Estudiante de Ing. en Sistemas Computacionales · Instituto Tecnológico de Morelia",
          "Computer Systems Engineering student · Instituto Tecnológico de Morelia"
        )}
      </p>

      <h1 id="hero-title" className="mt-4 max-w-3xl text-4xl md:text-5xl font-bold leading-tight tracking-tight">
        {tr(
          "Desarrollo web y de software, del front-end al backend.",
          "Web and software development, from front end to back end."
        )}
      </h1>

      <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
        {tr(
          "Soy Paulo César Pérez Martínez. Construyo con React, Next.js y Spring Boot, y quiero seguir creciendo en un equipo de software.",
          "I'm Paulo César Pérez Martínez. I build with React, Next.js and Spring Boot, and I want to keep growing on a software team."
        )}
      </p>

      <ul className="mt-6 flex flex-wrap gap-3 text-sm">
        <li className="inline-flex items-center gap-2 rounded-full border border-amber-400 bg-amber-100 px-3 py-1.5 font-medium text-amber-950 dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-200">
          <span aria-hidden="true">🏆</span>
          {tr("1er lugar · HackaPony 2026", "1st place · HackaPony 2026")}
        </li>
        <li className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1.5 text-slate-700 dark:border-slate-700 dark:text-slate-300">
          {tr(
            "Busco residencia profesional · ene–jun 2027 · Morelia",
            "Looking for a professional residency · Jan–Jun 2027 · Morelia"
          )}
        </li>
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button variant="primary" href={gh} target="_blank" rel="noreferrer">GitHub</Button>
        <Button href={li} target="_blank" rel="noreferrer">LinkedIn</Button>
        <Button href={mail}>{tr("Correo", "Email")}</Button>
        {HAS_CV && (
          <Button href="/cv.pdf" download>
            {tr("Descargar CV", "Download CV")}
          </Button>
        )}
      </div>
    </section>
  );
}
