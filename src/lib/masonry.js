// Geometría de la mampostería de cantera, inspirada en el acueducto de Morelia:
// muro irregular arriba, dovelas en el arco, sillares grandes y contrafuertes en los pilares.
// Todo se calcula una vez, con una semilla fija, para que el dibujo no cambie entre cargas.

export const TONES = ["#eea99d", "#e7a092", "#f2b7ab", "#e0978a", "#e9ae98", "#f0c0ae"];
export const MORTAR = "#bd7a6d";
export const SHADE = "#a9665b";

function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v) => Math.round(v * 10) / 10;

// Piedra de cuatro lados ligeramente irregular.
function stone(x, y, w, h, rnd, wobble) {
  const j = () => (rnd() - 0.5) * wobble;
  const g = 0.8; // media junta
  return (
    `M${n(x + g + j())} ${n(y + g + j())}` +
    `L${n(x + w - g + j())} ${n(y + g + j())}` +
    `L${n(x + w - g + j())} ${n(y + h - g + j())}` +
    `L${n(x + g + j())} ${n(y + h - g + j())}Z`
  );
}

// Rellena un rectángulo con hiladas y devuelve un trazo por tono (pocos nodos en el DOM).
// Con wrap, las piedras que cruzan el borde continúan del otro lado y la pieza se repite sin costura.
export function courses({ x = 0, y, width, height, rowH, stoneW, wobble = 2, seed = 1, wrap = false }) {
  const rnd = random(seed);
  const paths = TONES.map(() => "");
  const end = y + height;
  let top = y;
  while (top < end - 1) {
    let h = rowH[0] + rnd() * (rowH[1] - rowH[0]);
    if (end - top - h < rowH[0] * 0.6) h = end - top;
    const start = wrap ? -rnd() * stoneW[1] : 0;
    let left = start;
    const limit = wrap ? start + width : width;
    while (left < limit - 0.5) {
      let w = stoneW[0] + rnd() * (stoneW[1] - stoneW[0]);
      if (limit - left - w < stoneW[0] * 0.7) w = limit - left;
      const tone = Math.floor(rnd() * TONES.length);
      const d = stone(0, 0, w, h, rnd, wobble);
      const at = (dx) => d.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, (_, c, px, py) => `${c}${n(+px + x + dx)} ${n(+py + top)}`);
      paths[tone] += at(left);
      if (wrap && left < 0) paths[tone] += at(left + width);
      left += w;
    }
    top += h;
  }
  return paths;
}

// Dovelas: cuñas entre dos radios. `order` va de 0 (arranque) a 1 (clave).
export function voussoirs({ cx, cy, r, thickness, count, seed = 7 }) {
  const rnd = random(seed);
  const step = Math.PI / count;
  const mid = (count - 1) / 2;
  return Array.from({ length: count }, (_, i) => {
    const key = i === mid;
    const outer = r + thickness + (key ? 5 : (rnd() - 0.5) * 4);
    const a0 = Math.PI + i * step + 0.9 / r;
    const a1 = Math.PI + (i + 1) * step - 0.9 / r;
    const p = (rad, a) => `${n(cx + rad * Math.cos(a))} ${n(cy + rad * Math.sin(a))}`;
    return {
      d: `M${p(r, a0)}A${r} ${r} 0 0 1 ${p(r, a1)}L${p(outer, a1)}A${n(outer)} ${n(outer)} 0 0 0 ${p(outer, a0)}Z`,
      fill: key ? TONES[5] : TONES[Math.floor(rnd() * 5)],
      order: 1 - Math.abs(i - mid) / mid,
    };
  });
}

export const archPath = (cx, cy, r, bottom) =>
  `M${cx - r} ${bottom}V${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}V${bottom}Z`;
