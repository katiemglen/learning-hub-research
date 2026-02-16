"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "Overview", icon: "📋" },
  { id: "platforms", label: "Platform Analysis", icon: "🏗️" },
  { id: "auth", label: "Authentication", icon: "🔐" },
  { id: "trends", label: "EdTech Trends", icon: "🚀" },
  { id: "monetization", label: "Monetization", icon: "💰" },
  { id: "engagement", label: "Engagement", icon: "📊" },
  { id: "architecture", label: "Architecture", icon: "⚙️" },
  { id: "recommendations", label: "Recommendations", icon: "🎯" },
  { id: "sources", label: "Sources", icon: "📚" },
];

export function Sidebar() {
  const [active, setActive] = useState("overview");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-accent text-background w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-accent-dim transition-colors"
        aria-label="Toggle navigation"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 bg-surface/95 backdrop-blur-xl border-r border-border w-72 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
              <span className="text-accent text-sm font-bold">AI</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground leading-tight">
                Learning Hub
              </h1>
              <p className="text-[0.7rem] text-muted">Research & Architecture</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-100px)]">
          {sections.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center gap-2.5 ${
                active === id
                  ? "bg-accent/10 text-accent font-medium"
                  : "text-muted hover:text-foreground hover:bg-surface-hover"
              }`}
            >
              <span className="text-base">{icon}</span>
              <span>{label}</span>
              {active === id && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent nav-indicator" />
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-surface/95">
          <p className="text-[0.7rem] text-muted text-center">
            Prepared by Atlas · Feb 2026
          </p>
        </div>
      </aside>
    </>
  );
}
