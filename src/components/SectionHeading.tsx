"use client";

interface SectionHeadingProps {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
}

export function SectionHeading({
  id,
  number,
  title,
  subtitle,
  icon,
}: SectionHeadingProps) {
  return (
    <div id={id} className="mb-10 pt-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{icon}</span>
        <span className="text-accent font-mono text-sm font-medium tracking-wider">
          SECTION {number}
        </span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-lg mt-2">{subtitle}</p>
      )}
      <div className="h-px bg-gradient-to-r from-accent/40 via-accent/10 to-transparent mt-6" />
    </div>
  );
}
