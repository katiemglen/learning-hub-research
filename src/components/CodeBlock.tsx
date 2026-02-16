"use client";

interface CodeBlockProps {
  children: string;
  language?: string;
}

export function CodeBlock({ children, language }: CodeBlockProps) {
  return (
    <div className="my-6 relative group">
      {language && (
        <div className="absolute top-0 right-0 px-3 py-1 text-xs text-muted bg-surface rounded-bl-lg rounded-tr-xl border-b border-l border-border">
          {language}
        </div>
      )}
      <pre className="!rounded-xl">
        <code>{children}</code>
      </pre>
    </div>
  );
}
