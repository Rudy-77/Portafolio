import { useEffect, useRef } from "react";
import { useScroll, useSpring } from "motion/react";
import * as M from "motion/react-m";
import { useLang } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import useActiveSection from "../hooks/useActiveSection";
import { SECTIONS } from "../data/sections";

const toggleCls =
  "h-9 min-w-9 px-2.5 rounded-lg border border-ink-300 text-sm font-medium text-ink-800 " +
  "hover:bg-ink-100 dark:border-ink-700 dark:text-ink-100 dark:hover:bg-ink-800";

function ThemeIcon({ dark }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
        </>
      ) : (
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
      )}
    </svg>
  );
}

export default function Header() {
  const { tr, lang, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(SECTIONS.map((s) => s.id));
  const navRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  // En el celular el menú se desliza: mantiene a la vista la sección actual.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector('[aria-current="true"]');
    if (!link) return;
    nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 });
  }, [active, lang]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-200/70 bg-ink-50/75 backdrop-blur-lg dark:border-ink-800/60 dark:bg-ink-950/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 sm:px-5">
        <a href="#hero" className="h-12 flex items-center font-semibold tracking-tight">
          <span className="sm:hidden">Paulo C. Pérez</span>
          <span className="hidden sm:inline">Paulo César Pérez Martínez</span>
        </a>

        <div className="flex items-center gap-2 lg:order-3">
          <button
            type="button"
            onClick={toggleLang}
            className={toggleCls}
            aria-label={tr("Cambiar idioma a inglés", "Switch language to Spanish")}
          >
            <span aria-hidden="true">{lang === "es" ? "EN" : "ES"}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className={toggleCls}
            aria-label={
              theme === "dark"
                ? tr("Cambiar a tema claro", "Switch to light theme")
                : tr("Cambiar a tema oscuro", "Switch to dark theme")
            }
          >
            <ThemeIcon dark={theme === "dark"} />
          </button>
        </div>

        <nav
          ref={navRef}
          aria-label={tr("Secciones", "Sections")}
          className="order-last lg:order-2 relative w-full lg:w-auto -mx-4 sm:-mx-5 lg:mx-0 px-4 sm:px-5 lg:px-0 overflow-x-auto"
        >
          <ul className="flex items-center gap-1 pb-2 lg:pb-0 text-sm whitespace-nowrap">
            {SECTIONS.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    style={{ zIndex: 0 }}
                    href={`#${s.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={
                      "relative block rounded-full px-3 py-1.5 transition-colors " +
                      (isActive
                        ? "text-white dark:text-ink-950"
                        : "text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800")
                    }
                  >
                    {isActive && (
                      <M.span
                        layoutId="nav-activa"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ink-900 dark:bg-cantera-300"
                      />
                    )}
                    {tr(s.es, s.en)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {/* Avance de lectura */}
      <M.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-cantera-700 via-cantera-400 to-amber-200"
      />
    </header>
  );
}
