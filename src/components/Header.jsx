import { useLang } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import useActiveSection from "../hooks/useActiveSection";
import { SECTIONS } from "../data/sections";

const toggleCls =
  "h-9 min-w-9 px-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-800 " +
  "hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800";

export default function Header() {
  const { tr, lang, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(SECTIONS.map((s) => s.id));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 sm:px-5">
        <a href="#hero" className="h-12 flex items-center font-semibold tracking-tight">
          <span className="sm:hidden">Paulo C. Pérez</span>
          <span className="hidden sm:inline">Paulo César Pérez Martínez</span>
        </a>

        <div className="flex items-center gap-2 md:order-3">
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
            <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
          </button>
        </div>

        <nav
          aria-label={tr("Secciones", "Sections")}
          className="order-last md:order-2 w-full md:w-auto -mx-4 sm:-mx-5 md:mx-0 px-4 sm:px-5 md:px-0 overflow-x-auto"
        >
          <ul className="flex items-center gap-1 pb-2 md:pb-0 text-sm whitespace-nowrap">
            {SECTIONS.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={
                      "block rounded-lg px-3 py-1.5 transition-colors " +
                      (isActive
                        ? "bg-slate-900 text-white dark:bg-sky-300 dark:text-slate-950"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800")
                    }
                  >
                    {tr(s.es, s.en)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
