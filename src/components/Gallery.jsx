import { useRef, useState } from "react";
import { useLang } from "../context/LanguageContext";

// Capturas de un proyecto: una grande, miniaturas para cambiarla y vista ampliada.
export default function Gallery({ shots, demo = false, name }) {
  const { tr } = useLang();
  const [i, setI] = useState(0);
  const dialog = useRef(null);
  const shot = shots[i];

  return (
    <figure>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label={tr(`Ampliar captura de ${name}: ${tr(shot.alt)}`, `Enlarge ${name} screenshot: ${tr(shot.alt)}`)}
        className="block w-full cursor-zoom-in overflow-hidden rounded-xl ring-1 ring-ink-300 dark:ring-ink-700"
      >
        <img
          src={shot.src}
          alt=""
          width="1280"
          height="800"
          loading="lazy"
          className="aspect-[16/10] w-full bg-ink-200 object-cover object-top dark:bg-ink-800"
        />
      </button>

      {shots.length > 1 && (
        <ul className="mt-3 flex gap-3">
          {shots.map((s, n) => (
            <li key={s.src} className="w-1/3">
              <button
                type="button"
                aria-pressed={n === i}
                aria-label={tr(s.alt)}
                onClick={() => setI(n)}
                className={
                  "block w-full overflow-hidden rounded-lg transition-opacity " +
                  (n === i ? "ring-2 ring-cantera-500" : "opacity-60 ring-1 ring-ink-300 hover:opacity-100 dark:ring-ink-700")
                }
              >
                <img src={s.src} alt="" width="1280" height="800" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <figcaption className="mt-2 text-sm text-ink-600 dark:text-ink-400">
        {tr(shot.alt)}.{demo && " " + tr("Datos ficticios.", "Fictional data.")}
      </figcaption>

      <dialog
        ref={dialog}
        aria-label={tr(shot.alt)}
        onClick={() => dialog.current.close()}
        className="m-auto w-[min(94vw,1280px)] max-w-none bg-transparent p-0 backdrop:bg-ink-950/90"
      >
        <div className="mb-2 flex justify-end">
          <button type="button" className="rounded-lg bg-white px-4 py-2 font-medium text-ink-900">
            {tr("Cerrar", "Close")}
          </button>
        </div>
        <img src={shot.src} alt={tr(shot.alt)} width="1280" height="800" loading="lazy" className="h-auto w-full rounded-lg" />
      </dialog>
    </figure>
  );
}
