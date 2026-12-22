import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as M from "motion/react-m";
import { PortraitArch } from "./Aqueduct";
import Arcade from "./Arcade";
import Button from "./Button/Button";
import Orbit from "./Orbit";
import Typewriter from "./fx/Typewriter";
import { useLang } from "../context/LanguageContext";
import { contacts } from "../data/profile";
// TODO(paulo): foto provisional tomada del CV (268 × 250); reemplazar por el archivo original.
import photo from "../assets/foto.jpg";

// El botón «Descargar CV» se muestra con HAS_CV en true; necesita el archivo public/cv.pdf.
const HAS_CV = false;

const EASE = [0.22, 1, 0.36, 1];
const NAME = [["Paulo", "César"], ["Pérez", "Martínez"]];

// El nombre se enfoca letra por letra; los lectores de pantalla lo reciben completo.
function Name() {
  let n = 0;
  return (
    <>
      <span className="sr-only">Paulo César Pérez Martínez</span>
      {NAME.map((line, l) => (
        <span key={l} aria-hidden="true" className={`block ${l === 1 ? "text-cantera-700 dark:text-cantera-300" : ""}`}>
          {line.map((word, w) => (
            <span key={word} className={`inline-block whitespace-nowrap ${w === 0 ? "mr-[0.22em]" : ""}`}>
              {[...word].map((ch, i) => (
                <M.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: "0.5em", rotate: 8, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.1 + n++ * 0.035, ease: EASE }}
                >
                  {ch}
                </M.span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  const { tr } = useLang();
  const ref = useRef(null);
  const still = useReducedMotion();
  // Al bajar, el texto y el retrato se alejan a distinta velocidad.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 140]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 50]);

  const gh = contacts.find((c) => c.id === "github").href;
  const li = contacts.find((c) => c.id === "linkedin").href;
  const mail = contacts.find((c) => c.id === "email").href;

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-title" className="overflow-x-clip pt-28 lg:pt-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-5 md:grid-cols-[1fr,auto] md:items-end lg:gap-24 lg:pr-16">
        <M.div style={{ y: textY }} className="md:pb-12">
          <M.p
            {...rise(0)}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-800 dark:text-emerald-300"
          >
            <span aria-hidden="true" className="ping relative h-2 w-2 rounded-full bg-current" />
            {tr("Disponible para residencia profesional", "Available for a professional residency")}
          </M.p>
          <h1 id="hero-title" className="display text-[3.4rem] leading-[0.95] sm:text-7xl md:text-6xl lg:text-[6rem]">
            <Name />
          </h1>
          <M.div {...rise(0.8)}>
            <Typewriter
              key={tr("es", "en")}
              className="mt-6 h-8 whitespace-nowrap text-xl font-semibold sm:text-2xl"
              phrases={[
                tr("Front-end con React y Next.js", "Front end with React and Next.js"),
                tr("Back-end con Spring Boot", "Back end with Spring Boot"),
                tr("Modelos dentro de aplicaciones", "Models inside applications"),
              ]}
            />
          </M.div>
          <M.p {...rise(0.95)} className="mt-4 max-w-xl text-lg leading-relaxed text-ink-700 dark:text-ink-300">
            {tr(
              "Estudio Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Morelia, con egreso estimado en 2027. Puedo trasladarme con facilidad a Morelia, Querétaro, Celaya y Guadalajara.",
              "I study Computer Systems Engineering at Instituto Tecnológico de Morelia and expect to graduate in 2027. I can easily relocate to Morelia, Querétaro, Celaya and Guadalajara."
            )}
          </M.p>

          <M.div {...rise(1.1)} className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" href={mail}>{tr("Escríbeme", "Email me")}</Button>
            <Button size="lg" href="#proyectos">{tr("Ver proyectos", "View projects")}</Button>
            <Button size="lg" variant="ghost" href={gh} target="_blank" rel="noreferrer">GitHub</Button>
            <Button size="lg" variant="ghost" href={li} target="_blank" rel="noreferrer">LinkedIn</Button>
            {HAS_CV && (
              <Button href="/cv.pdf" download>
                {tr("Descargar CV", "Download CV")}
              </Button>
            )}
          </M.div>
        </M.div>

        {/* El arco del retrato se apoya en el acueducto. */}
        <div className="relative mx-auto w-60 lg:w-80">
          <M.div
            style={{ y: portraitY }}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.5, ease: EASE }}
          >
            <Orbit />
          </M.div>
          <PortraitArch className="relative w-full">
            <M.img
              src={photo}
              alt={tr("Retrato de Paulo César Pérez Martínez", "Portrait of Paulo César Pérez Martínez")}
              width="268"
              height="250"
              className="w-full max-w-none mix-blend-multiply"
              initial={{ y: "60%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
            />
          </PortraitArch>
        </div>
      </div>
      <Arcade />
    </section>
  );
}
