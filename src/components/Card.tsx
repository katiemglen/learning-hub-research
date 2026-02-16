"use client";

import { ReactNode } from "react";

interface CardProps {
  title?: string;
  icon?: string;
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function Card({ title, icon, children, accent, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        accent
          ? "border-accent/30 bg-accent-glow"
          : "border-border bg-surface"
      } ${className}`}
    >
      {(title || icon) && (
        <div className="flex items-center gap-2 mb-3">
          {icon && <span className="text-xl">{icon}</span>}
          {title && (
            <h4 className="font-semibold text-foreground">{title}</h4>
          )}
        </div>
      )}
      <div className="text-[0.925rem] leading-relaxed text-foreground/80">
        {children}
      </div>
    </div>
  );
}

export function CardGrid({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return (
    <div
      className={`grid gap-4 my-6 ${
        cols === 3
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 md:grid-cols-2"
      }`}
    >
      {children}
    </div>
  );
}
