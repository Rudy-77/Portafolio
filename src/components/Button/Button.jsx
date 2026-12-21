function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const variants = {
  primary:
    "bg-sky-700 text-white hover:bg-sky-800 dark:bg-sky-300 dark:text-slate-950 dark:hover:bg-sky-200",
  secondary:
    "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800",
  ghost:
    "bg-transparent text-slate-800 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-800",
  link: "bg-transparent text-sky-800 hover:underline px-0 py-0 dark:text-sky-300",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4",
  lg: "h-12 px-5 text-lg",
};

function Button({
  children,
  variant = "secondary",
  size = "md",
  href,
  leadingIcon: LeadingIcon,
  trailingIcon: TrailingIcon,
  loading = false,
  className = "",
  ...props
}) {
  const Comp = href ? "a" : "button";

  return (
    <Comp
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium",
        "transition-colors duration-200 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5",
        "disabled:opacity-50 disabled:pointer-events-none",
        sizes[size],
        variants[variant],
        className
      )}
      {...props}
    >
      {loading ? (
        <Spinner />
      ) : (
        <>
          {LeadingIcon ? <LeadingIcon className="w-4 h-4" /> : null}
          <span>{children}</span>
          {TrailingIcon ? <TrailingIcon className="w-4 h-4" /> : null}
        </>
      )}
    </Comp>
  );
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
    </svg>
  );
}

export default Button;
