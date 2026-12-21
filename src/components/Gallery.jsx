import { useRef, useState } from "react";
import * as M from "motion/react-m";
import { useLang } from "../context/LanguageContext";

const SPRING = { type: "spring", stiffness: 130, damping: 19 };

// Lugar de cada captura en el abanico según su distancia a la que está al frente.
const FAN = {
  wide: [
    { x: "0%", y: "6%", rotate: 0, scale: 0.94, zIndex: 3 },
    { x: "11%", y: "-9%", rotate: 5, scale: 0.8, zIndex: 2 },
    { x: "-11%", y: "-9%", rotate: -5, scale: 0.8, zIndex: 1 },
  ],
  phone: [
    { x: "0%", y: "0%", rotate: 0, scale: 1, zIndex: 3 },
    { x: "74%", y: "5%", rotate: 9, scale: 0.86, zIndex: 2 },
    { x: "-74%", y: "5%", rotate: -9, scale: 0.86, zIndex: 1 },
  ],
};
const CLOSED = { x: "0%", y: "30%", rotate: 0, scale: 0.7, opacity: 0 };

// Capturas de un proyecto en abanico: al entrar se abren, las de atrás pasan al frente y la de enfrente se amplía.
export default function Gallery({ shots, demo = false, phone = false, credit, name }) {
  const { tr } = useLang();
  const [front, setFront] = useState(0);
  const dialog = useRef(null);
  const shot = shots[front];
  const size = phone ? { width: 780, height: 1308 } : { width: 1280, height: 800 };
  const fan = FAN[phone ? "phone" : "wide"];

  return (
    <figure>
      <M.div
        className={`tilt relative mx-auto ${phone ? "aspect-[780/1308] w-[46%] max-w-[15rem]" : "aspect-[16/11]"}`}
        initial="closed"
        whileInView="open"
        viewport={{ once: true, amount: 0.35 }}
      >
        {shots.map((s, i) => {
          const place = (i - front + shots.length) % shots.length;
          const isFront = place === 0;
          return (
            <M.button
              key={s.src}
              type="button"
              variants={{ closed: CLOSED, open: { opacity: 1, ...fan[place] } }}
              transition={{ ...SPRING, delay: place * 0.05 }}
              whileHover={isFront ? { scale: fan[0].scale * 1.02 } : { y: "-14%" }}
              onClick={() => (isFront ? dialog.current.showModal() : setFront(i))}
              aria-label={
                isFront
                  ? tr(`Ampliar captura de ${name}: ${tr(s.alt)}`, `Enlarge ${name} screenshot: ${tr(s.alt)}`)
                  : tr(`Traer al frente: ${tr(s.alt)}`, `Bring to front: ${tr(s.alt)}`)
              }
              className={
                "absolute inset-x-0 top-0 block overflow-hidden bg-ink-950 shadow-2xl shadow-ink-950/40 " +
                (phone ? "rounded-[1.6rem] border-[5px] border-ink-950 ring-1 ring-ink-500/60 " : "rounded-xl ring-1 ring-ink-900/20 dark:ring-white/15 ") +
                (isFront ? "cursor-zoom-in" : "")
              }
            >
              {!phone && (
                <span aria-hidden="true" className="flex h-5 items-center gap-1.5 bg-ink-900 px-3 sm:h-6">
                  <i className="h-2 w-2 rounded-full bg-cantera-500" />
                  <i className="h-2 w-2 rounded-full bg-amber-400" />
                  <i className="h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              )}
              <img src={s.src} alt="" {...size} loading="lazy" className={`w-full object-cover object-top ${phone ? "" : "aspect-[16/10]"}`} />
              <span
                aria-hidden="true"
                className={`absolute inset-0 bg-ink-950 transition-opacity duration-500 ${isFront ? "opacity-0" : "opacity-40"}`}
              />
            </M.button>
          );
        })}
      </M.div>

      <figcaption className="mt-6 text-center text-sm text-ink-700 dark:text-ink-300">
        {shots.length > 1 && (
          <span className="mb-1 flex justify-center">
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={tr(s.alt)}
                aria-pressed={i === front}
                onClick={() => setFront(i)}
                className="group p-2"
              >
                <span
                  className={
                    "block h-2 rounded-full transition-all duration-300 " +
                    (i === front ? "w-8 bg-cantera-600 dark:bg-cantera-300" : "w-2 bg-ink-400 group-hover:bg-ink-600 dark:bg-ink-600 dark:group-hover:bg-ink-400")
                  }
                />
              </button>
            ))}
          </span>
        )}
        {tr(shot.alt)}. {demo && tr("Datos ficticios.", "Fictional data.")}
        {credit && tr(credit)}
      </figcaption>

      <dialog
        ref={dialog}
        aria-label={tr(shot.alt)}
        onClick={() => dialog.current.close()}
        className={`m-auto max-w-none bg-transparent p-0 backdrop:bg-ink-950/90 ${phone ? "w-[min(90vw,26rem)]" : "w-[min(94vw,1280px)]"}`}
      >
        <div className="mb-2 flex justify-end">
          <button type="button" className="rounded-lg bg-white px-4 py-2 font-medium text-ink-900">
            {tr("Cerrar", "Close")}
          </button>
        </div>
        <img src={shot.src} alt={tr(shot.alt)} {...size} loading="lazy" className="h-auto w-full rounded-lg" />
      </dialog>
    </figure>
  );
}
