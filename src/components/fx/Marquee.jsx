// Cinta continua. El contenido se duplica para que el ciclo no tenga corte; la copia queda oculta a lectores.
export default function Marquee({ children, speed = 40, reverse = false, className = "" }) {
  return (
    <div className={`marquee ${className}`}>
      {[0, 1].map((n) => (
        <div
          key={n}
          aria-hidden={n === 1 || undefined}
          className="marquee-track"
          style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
