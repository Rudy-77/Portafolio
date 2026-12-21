import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

const rand = (a, b) => a + Math.random() * (b - a);

// Fondo de toda la página: estrellas que titilan y chispas de luz cálida que suben desde el acueducto.
export default function Sky() {
  const ref = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dark = theme === "dark";
    let w, h, stars, sparks, frame;
    const mouse = { x: 0, y: 0, cx: 0, cy: 0 };

    const setup = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const area = (w * h) / 10000;
      stars = Array.from({ length: dark ? Math.min(140, area) : 0 }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(0.4, 1.4), phase: rand(0, 6.3), speed: rand(0.4, 1.4), depth: rand(0.2, 1),
      }));
      sparks = Array.from({ length: Math.min(26, Math.max(10, area / 5)) }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(0.8, 2), vy: rand(6, 20), sway: rand(6, 26), phase: rand(0, 6.3),
      }));
    };

    const draw = (ms) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      mouse.cx += (mouse.x - mouse.cx) * 0.04;
      mouse.cy += (mouse.y - mouse.cy) * 0.04;
      ctx.fillStyle = "#dfe6ff";
      for (const s of stars) {
        ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(s.phase + t * s.speed));
        ctx.beginPath();
        ctx.arc(s.x + mouse.cx * s.depth, s.y + mouse.cy * s.depth, s.r, 0, 6.3);
        ctx.fill();
      }
      for (const p of sparks) {
        const y = h - ((h - p.y + t * p.vy) % (h + 20));
        const x = p.x + Math.sin(p.phase + t * 0.5) * p.sway;
        const fade = Math.min(1, y / (h * 0.5));
        ctx.fillStyle = dark ? "#ffc58f" : "#c9665a";
        ctx.globalAlpha = fade * (dark ? 0.08 : 0.06);
        ctx.beginPath();
        ctx.arc(x, y, p.r * 4, 0, 6.3);
        ctx.fill();
        ctx.globalAlpha = fade * (dark ? 0.7 : 0.35);
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, 6.3);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (ms) => {
      draw(ms);
      frame = requestAnimationFrame(loop);
    };
    const onResize = () => {
      setup();
      if (still) draw(0);
    };
    const onMove = (e) => {
      mouse.x = (e.clientX / w - 0.5) * -24;
      mouse.y = (e.clientY / h - 0.5) * -24;
    };

    onResize();
    window.addEventListener("resize", onResize);
    if (!still) {
      window.addEventListener("pointermove", onMove, { passive: true });
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="sky-glow sky-glow-a" />
      <div className="sky-glow sky-glow-b" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
