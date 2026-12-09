import { type ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

/** Icon + title + description card. Renders an <li>: place it inside a <ul>/<ol>. */
export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <li className="flex items-center gap-4 rounded-xl border border-line/70 bg-card/90 p-4 shadow-sm backdrop-blur-sm sm:p-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-primary">
        {icon}
      </span>
      <div>
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        <p className="text-sm text-muted">{description}</p>
      </div>
    </li>
  );
}
