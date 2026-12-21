// Autor: Paulo César Pérez Martínez
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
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
    <footer className="mt-8 border-t border-ink-200 py-6 dark:border-ink-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 text-sm text-ink-600 dark:text-ink-400 sm:px-5">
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
        <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
        <div className="min-h-dvh">
          <Header />
          <main>
            <Hero />
            <div className="mx-auto max-w-5xl px-4 sm:px-5">
              <Projects />
              <Timeline />
              <Growth />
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
