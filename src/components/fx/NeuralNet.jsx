// Red neuronal decorativa: las señales recorren algunas conexiones de izquierda a derecha.
const LAYERS = [5, 7, 7, 3];
const W = 420;
const H = 320;
const nodes = LAYERS.map((count, l) =>
  Array.from({ length: count }, (_, i) => ({
    x: 24 + (l * (W - 48)) / (LAYERS.length - 1),
    y: H / 2 + (i - (count - 1) / 2) * 42,
  }))
);
const links = nodes.slice(0, -1).flatMap((layer, l) =>
  layer.flatMap((a, i) => nodes[l + 1].map((b, j) => ({ d: `M${a.x} ${a.y}L${b.x} ${b.y}`, l, live: (i * 3 + j * 5 + l) % 6 === 0, k: i + j })))
);

export default function NeuralNet({ className = "" }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className={className} fill="none">
      <g className="stroke-ink-400 dark:stroke-ink-600" strokeWidth="0.8" opacity="0.45">
        {links.map((k, i) => <path key={i} d={k.d} />)}
      </g>
      <g className="stroke-cantera-500 dark:stroke-cantera-300" strokeWidth="2" strokeLinecap="round">
        {links.filter((k) => k.live).map((k, i) => (
          <path key={i} d={k.d} pathLength="1" className="signal" style={{ animationDelay: `${k.l * 0.7 + (k.k % 4) * 0.45}s` }} />
        ))}
      </g>
      {nodes.flatMap((layer, l) =>
        layer.map((n, i) => (
          <circle
            key={`${l}-${i}`}
            cx={n.x}
            cy={n.y}
            r={l === LAYERS.length - 1 ? 11 : 7}
            strokeWidth="2"
            className="neuron fill-ink-50 stroke-cantera-500 dark:fill-ink-950 dark:stroke-cantera-300"
            style={{ animationDelay: `${l * 0.7 + (i % 4) * 0.45}s` }}
          />
        ))
      )}
    </svg>
  );
}
