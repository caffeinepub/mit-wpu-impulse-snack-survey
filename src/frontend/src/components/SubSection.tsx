import type { ReactNode } from "react";

interface SubSectionProps {
  code: string;
  title: string;
  note?: string;
  children: ReactNode;
}

export function SubSection({ code, title, note, children }: SubSectionProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
          {code}
        </span>
        <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase">
          {title}
        </h3>
      </div>
      {note && (
        <p className="text-xs text-muted-foreground italic mb-3 bg-accent/30 px-3 py-2 rounded border border-border">
          {note}
        </p>
      )}
      {children}
    </div>
  );
}
