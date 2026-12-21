import { useEffect, useState } from "react";
import { useLang } from "../context/LanguageContext";

const parts = () => {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Mexico_City", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return f.format(new Date()).split(":");
};

// Hora de Morelia: el sol o la luna recorren el arco según la hora (día de 6 a 19 h).
export default function MoreliaClock() {
  const { tr } = useLang();
  const [[h, m], setTime] = useState(parts);

  useEffect(() => {
    const id = setInterval(() => setTime(parts()), 5000);
    return () => clearInterval(id);
  }, []);

  const hour = Number(h) + Number(m) / 60;
  const day = hour >= 6 && hour < 19;
  const travel = day ? (hour - 6) / 13 : ((hour - 19 + 24) % 24) / 11;
  const a = Math.PI * (1 + travel);
  const x = 100 + 80 * Math.cos(a);
  const y = 96 + 80 * Math.sin(a);

  return (
    <div className="text-center">
      <svg viewBox="0 0 200 104" aria-hidden="true" className="mx-auto h-auto w-full max-w-[15rem] overflow-visible">
        <path d="M20 96a80 80 0 0 1 160 0" fill="none" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" className="stroke-cantera-500 dark:stroke-cantera-300" />
        <circle cx={x} cy={y} r="20" className="lamp" fill={day ? "#ffb648" : "#c3cbe6"} opacity="0.25" />
        <circle cx={x} cy={y} r="10" fill={day ? "#ffb648" : "#c3cbe6"} stroke={day ? "none" : "#6b78a8"} />
      </svg>
      <p className="display -mt-14 text-5xl tabular-nums">
        {h}<span className="caret-colon">:</span>{m}
      </p>
      <p className="mt-2 text-ink-700 dark:text-ink-300">{tr("Hora en Morelia, Michoacán", "Time in Morelia, Michoacán")}</p>
    </div>
  );
}
