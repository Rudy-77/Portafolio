import * as M from "motion/react-m";
import Arcade from "./Arcade";
import Button from "./Button/Button";
import { useLang } from "../context/LanguageContext";
import { contacts } from "../data/profile";
// TODO(paulo): foto provisional tomada del CV (268 × 250); reemplazar por el archivo original.
import photo from "../assets/foto.jpg";

// El botón «Descargar CV» se muestra con HAS_CV en true; necesita el archivo public/cv.pdf.
const HAS_CV = false;

export default function Hero() {
  const { tr } = useLang();
  const gh = contacts.find((c) => c.id === "github").href;
  const li = contacts.find((c) => c.id === "linkedin").href;
  const mail = contacts.find((c) => c.id === "email").href;

  return (
    <section id="hero" aria-labelledby="hero-title" className="pt-28 lg:pt-24">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-5 md:grid-cols-[1fr,auto] md:items-end md:gap-12">
        <div className="md:pb-12">
          <h1 id="hero-title" className="display text-5xl leading-[0.95] sm:text-6xl lg:text-[5.5rem]">
            Paulo César <br />
            Pérez Martínez
          </h1>
          <p className="mt-5 max-w-xl text-xl font-medium leading-snug sm:text-2xl">
            {tr(
              "Desarrollo web y de software, del front-end al backend.",
              "Web and software development, from front end to back end."
            )}
          </p>
          <p className="mt-4 max-w-xl text-ink-700 dark:text-ink-300">
            {tr(
              "Estudio Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Morelia, con egreso estimado en 2027. Busco residencia profesional y puedo trasladarme con facilidad a Morelia, Querétaro, Celaya y Guadalajara.",
              "I study Computer Systems Engineering at Instituto Tecnológico de Morelia and expect to graduate in 2027. I'm looking for a professional residency and can easily relocate to Morelia, Querétaro, Celaya and Guadalajara."
            )}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="primary" href={mail}>{tr("Escríbeme", "Email me")}</Button>
            <Button href={gh} target="_blank" rel="noreferrer">GitHub</Button>
            <Button href={li} target="_blank" rel="noreferrer">LinkedIn</Button>
            {HAS_CV && (
              <Button href="/cv.pdf" download>
                {tr("Descargar CV", "Download CV")}
              </Button>
            )}
          </div>
        </div>

        {/* El arco del retrato se apoya en la arquería: mismo color, una sola pieza. */}
        <div className="arch relative mx-auto -mb-px w-64 bg-cantera-300 px-5 pt-5 lg:w-80">
          <div className="arch flex h-72 items-end overflow-hidden bg-cantera-100 lg:h-[22rem]">
            <M.img
              src={photo}
              alt={tr("Retrato de Paulo César Pérez Martínez", "Portrait of Paulo César Pérez Martínez")}
              width="268"
              height="250"
              className="w-full max-w-none mix-blend-multiply"
              initial={{ y: "60%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>
      <Arcade />
    </section>
  );
}
