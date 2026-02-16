"use client";

interface SubHeadingProps {
  id?: string;
  children: React.ReactNode;
}

export function SubHeading({ id, children }: SubHeadingProps) {
  return (
    <h3
      id={id}
      className="text-xl md:text-2xl font-semibold text-foreground mt-10 mb-4 flex items-center gap-2"
    >
      <span className="w-1.5 h-6 bg-accent rounded-full inline-block" />
      {children}
    </h3>
  );
}

export function SubSubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-lg font-semibold text-foreground/90 mt-8 mb-3">
      {children}
    </h4>
  );
}
