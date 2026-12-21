import Reveal from "./Reveal";

export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-16">
      <Reveal>
        <h2 id={`${id}-title`} className="text-2xl md:text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {intro ? <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">{intro}</p> : null}
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
