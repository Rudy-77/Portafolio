import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const LanguageContext = createContext(null);

function readStoredLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // localStorage no disponible: se usa el idioma por defecto.
  }
  return "es";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // se ignora
    }
  }, [lang]);

  // tr("texto es", "text en")  o  tr({ es: "...", en: "..." })
  const tr = useCallback(
    (es, en) => {
      if (es && typeof es === "object") return es[lang] ?? es.es;
      return lang === "es" ? es : (en ?? es);
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, tr, toggleLang: () => setLang((l) => (l === "es" ? "en" : "es")) }),
    [lang, tr]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang debe usarse dentro de LanguageProvider");
  return ctx;
}
