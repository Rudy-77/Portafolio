import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

// Número que cuenta desde cero al aparecer. Si el valor no es numérico, se muestra tal cual.
export default function CountUp({ value, delay = 0 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const number = Number(String(value).replace(/,/g, ""));
  const counts = !still && Number.isFinite(number);

  useEffect(() => {
    const el = ref.current;
    if (!counts) {
      el.textContent = value;
      return;
    }
    if (!seen) {
      el.textContent = "0";
      return;
    }
    const run = animate(0, number, {
      duration: 1.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => (el.textContent = Math.round(n).toLocaleString("en-US")),
    });
    return () => run.stop();
  }, [seen, counts, number, value, delay]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums" />
    </>
  );
}
