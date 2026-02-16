"use client";

import { ReactNode } from "react";

type CalloutVariant = "insight" | "recommendation" | "warning" | "tip";

const variants: Record<
  CalloutVariant,
  { icon: string; bg: string; border: string; title: string; iconColor: string }
> = {
  insight: {
    icon: "💡",
    bg: "bg-amber-dim",
    border: "border-amber/30",
    title: "Key Insight",
    iconColor: "text-amber",
  },
  recommendation: {
    icon: "✅",
    bg: "bg-green-dim",
    border: "border-green/30",
    title: "Recommendation",
    iconColor: "text-green",
  },
  warning: {
    icon: "⚠️",
    bg: "bg-rose-dim",
    border: "border-rose/30",
    title: "Important",
    iconColor: "text-rose",
  },
  tip: {
    icon: "🎯",
    bg: "bg-cyan-dim",
    border: "border-cyan/30",
    title: "Pro Tip",
    iconColor: "text-cyan",
  },
};

interface CalloutProps {
  variant: CalloutVariant;
  title?: string;
  children: ReactNode;
}

export function Callout({ variant, title, children }: CalloutProps) {
  const v = variants[variant];
  return (
    <div
      className={`${v.bg} ${v.border} border rounded-xl p-5 my-6`}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0 mt-0.5">{v.icon}</span>
        <div>
          <p className={`font-semibold text-sm uppercase tracking-wide mb-1 ${v.iconColor}`}>
            {title || v.title}
          </p>
          <div className="text-[0.925rem] leading-relaxed text-foreground/90">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
