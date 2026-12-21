// Autor: Paulo César Pérez Martínez
import { LanguageProvider, useLang } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Growth from "./components/Growth";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

function Footer() {
  const { tr } = useLang();
  return (
    <footer className="mt-8 border-t border-slate-200 py-6 dark:border-slate-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 text-sm text-slate-600 dark:text-slate-400 sm:px-5">
        <p>© {new Date().getFullYear()} Paulo César Pérez Martínez</p>
        <a href="#hero" className="rounded hover:underline">
          {tr("Volver arriba", "Back to top")}
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-dvh">
          <Header />
          <main className="mx-auto max-w-5xl px-4 sm:px-5">
            <Hero />
            <Projects />
            <Timeline />
            <Growth />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
