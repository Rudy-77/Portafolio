export default function TechBadge({ name, Icon, href }) {
  const Comp = href ? "a" : "div";
  return (
    <Comp
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noreferrer" : undefined}
      className="flex items-center gap-2 rounded-xl border border-ink-300 bg-white px-3 py-2 text-sm
                 text-ink-800 transition hover:shadow-sm motion-safe:hover:-tranink-y-0.5
                 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100"
      title={name}
    >
      <Icon className="w-5 h-5" />
      <span>{name}</span>
    </Comp>
  );
}
