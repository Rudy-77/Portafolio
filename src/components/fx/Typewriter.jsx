import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

// Escribe y borra cada frase en turno. Los lectores de pantalla reciben la lista completa.
export default function Typewriter({ phrases, className = "" }) {
  const still = useReducedMotion();
  const [state, setState] = useState({ i: 0, n: 0, back: false });
  const phrase = phrases[state.i];

  useEffect(() => {
    if (still) return;
    const full = !state.back && state.n >= phrase.length;
    const wait = full ? 2200 : state.back ? 28 : 65;
    const id = setTimeout(() => {
      setState((s) => {
        if (full) return { ...s, back: true };
        if (s.back && s.n <= 0) return { i: (s.i + 1) % phrases.length, n: 0, back: false };
        return { ...s, n: s.n + (s.back ? -1 : 1) };
      });
    }, wait);
    return () => clearTimeout(id);
  }, [state, phrase, phrases.length, still]);

  return (
    <p className={className}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">
        {still ? phrases[0] : phrase.slice(0, state.n)}
        <span className="caret" />
      </span>
    </p>
  );
}
