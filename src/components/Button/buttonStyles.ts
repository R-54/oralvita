const base =
  "inline-flex min-h-12 items-center justify-center rounded-[10px] border px-6 py-3 text-[0.9375rem] font-semibold transition-colors active:translate-y-px focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none";

const variants = {
  primary: "border-transparent bg-primary text-on-primary hover:bg-primary-hover",
  secondary: "border-primary/50 bg-card text-ink hover:border-primary",
  accent: "border-transparent bg-accent text-on-accent hover:bg-accent-hover",
} as const;

export type ButtonVariant = keyof typeof variants;

/** Classes for anything that should look like a button (`<a>` or `<button>`). */
export function buttonClass(variant: ButtonVariant, extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}
