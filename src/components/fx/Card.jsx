// Tarjeta de vidrio con un brillo que sigue al puntero. Expone --mx/--my (posición) y --tx/--ty (de -1 a 1).
function track(e) {
  if (e.pointerType === "touch") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  el.style.setProperty("--tx", ((x / r.width) * 2 - 1).toFixed(3));
  el.style.setProperty("--ty", ((y / r.height) * 2 - 1).toFixed(3));
}

function rest(e) {
  e.currentTarget.style.setProperty("--tx", 0);
  e.currentTarget.style.setProperty("--ty", 0);
}

export default function Card({ className = "", children, ...props }) {
  return (
    <div onPointerMove={track} onPointerLeave={rest} className={`glow-card ${className}`} {...props}>
      {children}
    </div>
  );
}
