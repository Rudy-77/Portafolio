import { useEffect, useRef, useState } from "react";

// Marca el elemento como visible la primera vez que entra al viewport.
// Si el navegador no soporta IntersectionObserver, se muestra de inmediato.
export default function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return [ref, visible];
}
