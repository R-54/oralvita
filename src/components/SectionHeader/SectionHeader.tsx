interface SectionHeaderProps {
  /** Id of the <h2>, so the parent section can use aria-labelledby. */
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <header className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-serif text-[clamp(1.5rem,5.5vw,2rem)] leading-tight font-semibold text-balance text-ink lg:text-[2.5rem]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm text-pretty sm:text-base">{subtitle}</p>
      )}
    </header>
  );
}
