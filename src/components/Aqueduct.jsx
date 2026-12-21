import { useId } from "react";
import * as M from "motion/react-m";
import { MORTAR, SHADE, TONES, archPath, courses, voussoirs } from "../lib/masonry";

// Un tramo (bay) mide 250 × 350: medio pilar, vano y medio pilar.
const BAY = 250;
const H = 350;
const R = 92;
const SPRING = 166;
const DEPTH = 13; // grosor visible del intradós

const wall = courses({ y: 13, width: BAY * 2, height: 167, rowH: [12, 18], stoneW: [16, 42], wobble: 3, seed: 21, wrap: true });
const piers = courses({ y: 180, width: BAY * 2, height: H - 180, rowH: [26, 32], stoneW: [30, 44], wobble: 1.6, seed: 5, wrap: true });
const coping = courses({ y: 0, width: BAY * 2, height: 10, rowH: [10, 10], stoneW: [44, 70], wobble: 0.8, seed: 9, wrap: true });
const ring = voussoirs({ cx: BAY / 2, cy: SPRING, r: R, thickness: 20, count: 17 });
// Contrafuerte centrado en x = 0; cada tramo dibuja una mitad a cada lado.
const buttress = courses({ x: -19, y: 208, width: 38, height: H - 208 - 14, rowH: [24, 30], stoneW: [38, 38], wobble: 1.2, seed: 3 });
const joints = Array.from({ length: 6 }, (_, i) => SPRING + 14 + i * 29);

const Stones = ({ paths }) => paths.map((d, i) => d && <path key={i} d={d} fill={TONES[i]} />);

function Buttress({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M-19 208H19V${H}H-19Z`} fill={MORTAR} />
      <Stones paths={buttress} />
      <path d="M-14 186H14L21 208H-21Z" fill={TONES[5]} />
      <path d="M-21 208H21V212H-21Z" fill={SHADE} />
      <path d={`M19 212H24V${H}H19Z`} fill={SHADE} opacity="0.55" />
      <path d={`M-23 ${H - 13}H23V${H}H-23Z`} fill={TONES[2]} />
      <path d={`M-23 ${H - 14}H23V${H - 12}H-23Z`} fill={SHADE} opacity="0.6" />
    </g>
  );
}

// Un tramo del acueducto. `index` alterna las dos mitades del muro; con `delay` las dovelas
// se colocan desde los arranques hasta la clave.
export function Bay({ index = 0, delay = null, className = "" }) {
  const clip = useId();
  const light = useId();
  const cx = BAY / 2;
  const Voussoir = delay == null ? "path" : M.path;
  return (
    <svg viewBox={`0 0 ${BAY} ${H}`} aria-hidden="true" className={`block h-auto w-[calc(100%+1px)] max-w-none ${className}`}>
      <defs>
        <clipPath id={clip}>
          <path d={archPath(cx, SPRING, R, H + 6)} />
        </clipPath>
        <radialGradient id={light} cx="0.5" cy="1" r="0.85">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#f2a35e" stopOpacity="0.5" />
          <stop offset="1" stopColor="#c9665a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={BAY} height={H + 6} fill={MORTAR} />
      <g transform={`translate(${-(index % 2) * BAY} 0)`}>
        <Stones paths={wall} />
        <Stones paths={piers} />
        <Stones paths={coping} />
        <path d={`M0 10H${BAY * 2}V14H0Z`} fill={SHADE} />
      </g>
      <path d={archPath(cx, SPRING, R + 21, SPRING)} fill={MORTAR} />
      {ring.map((v, i) => (
        <Voussoir
          key={i}
          d={v.d}
          fill={v.fill}
          {...(delay != null && {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3, delay: delay + v.order * 0.7, ease: "easeOut" },
          })}
        />
      ))}
      <Buttress x={0} />
      <Buttress x={BAY} />
      {/* Intradós: el grosor del muro que se ve por dentro del arco */}
      <g clipPath={`url(#${clip})`}>
        <path d={archPath(cx, SPRING, R, H + 6)} fill={SHADE} />
        {joints.map((y) => (
          <path key={y} d={`M${cx + R - DEPTH - 4} ${y + 3}L${cx + R} ${y}`} stroke={MORTAR} strokeWidth="1.6" />
        ))}
        <path d={archPath(cx - DEPTH, SPRING + 3, R, H + 6)} className="fill-ink-50 dark:fill-ink-950" />
        {/* Lámpara al pie del vano: parpadea al encenderse, como la iluminación nocturna del acueducto */}
        <M.rect
          x={cx - R}
          y={H - 190}
          width={R * 2 - DEPTH}
          height="200"
          fill={`url(#${light})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 0.8, 0.15, 0.9, 0.5, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: (delay ?? index * 0.12) + 0.9 }}
        />
      </g>
    </svg>
  );
}

// Arco del retrato: 320 × 380, con dovelas, impostas y jambas de sillares.
const PW = 320;
const PH = 380;
const PR = 128;
const jambs = [0, PW - 32].map((x, i) =>
  courses({ x, y: 172, width: 32, height: PH - 172, rowH: [26, 34], stoneW: [32, 32], wobble: 1.4, seed: 31 + i })
);
const portraitRing = voussoirs({ cx: PW / 2, cy: PW / 2, r: PR, thickness: 27, count: 19, seed: 12 });

export function PortraitArch({ children, className = "" }) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${PW} / ${PH}` }}>
      <div className="arch absolute bottom-0 left-[10%] right-[10%] top-[8.42%] flex items-end overflow-hidden bg-cantera-100">
        {children}
      </div>
      <svg viewBox={`0 0 ${PW} ${PH}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <path
          fillRule="evenodd"
          fill={MORTAR}
          d={`${archPath(PW / 2, PW / 2, PR + 28, PH)}${archPath(PW / 2, PW / 2, PR, PH + 1)}`}
        />
        <path d={`M4 160H${PW / 2 - PR}V${PH}H0V172ZM${PW - 4} 160H${PW / 2 + PR}V${PH}H${PW}V172Z`} fill={MORTAR} />
        {portraitRing.map((v, i) => (
          <path key={i} d={v.d} fill={v.fill} />
        ))}
        {jambs.map((paths, i) => (
          <Stones key={i} paths={paths} />
        ))}
        {/* Impostas */}
        <path d="M-5 158H37V168H-5ZM283 158H325V168H283Z" fill={TONES[5]} />
        <path d="M-2 168H34V172H-2ZM286 168H322V172H286Z" fill={SHADE} />
        {/* Sombra del muro sobre el interior */}
        <path d={`M34 ${PH}V160A126 126 0 0 1 286 160V${PH}`} fill="none" stroke={SHADE} strokeWidth="4" opacity="0.45" />
      </svg>
    </div>
  );
}
