export default function Section({ id, title, intro, className = "py-16 md:py-24", children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={className}>
      <h2 id={`${id}-title`} className="display text-4xl md:text-5xl">
        {title}
      </h2>
      {intro ? <p className="mt-3 max-w-2xl text-lg text-ink-600 dark:text-ink-300">{intro}</p> : null}
      <div className="mt-10">{children}</div>
    </section>
  );
}
