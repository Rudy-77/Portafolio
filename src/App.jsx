// Autor: Paulo César Pérez Martínez
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { LanguageProvider, useLang } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Bay } from "./components/Aqueduct";
import Sky from "./components/fx/Sky";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TechStrip from "./components/TechStrip";
import Projects from "./components/Projects";
import About from "./components/About";
import AppliedAI from "./components/AppliedAI";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

function Footer() {
  const { tr } = useLang();
  return (
    <footer>
      {/* El acueducto cierra la página como la abrió */}
      <div aria-hidden="true" className="relative flex justify-center overflow-hidden">
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i} className="w-[125px] shrink-0">
            <Bay index={i} />
          </div>
        ))}
        <span className="channel" />
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 text-sm text-ink-600 dark:text-ink-400 sm:px-5">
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
        <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
        <div className="min-h-dvh overflow-x-clip">
          <Sky />
          <Header />
          <main>
            <Hero />
            <TechStrip />
            <div className="mx-auto max-w-6xl px-4 sm:px-5">
              <Projects />
              <About />
              <AppliedAI />
              <Skills />
              <Education />
              <Contact />
            </div>
          </main>
          <Footer />
        </div>
        </MotionConfig>
        </LazyMotion>
      </LanguageProvider>
    </ThemeProvider>
  );
}
