import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  badge?: string;
}

export function SectionCard({
  title,
  subtitle,
  children,
  badge,
}: SectionCardProps) {
  return (
    <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden mb-5 animate-fade-in">
      <div className="px-6 py-4 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-3">
          {badge && (
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
              {badge}
            </span>
          )}
          <div>
            <h2 className="font-semibold text-foreground text-base">{title}</h2>
            {subtitle && (
              <p className="text-muted-foreground text-xs mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}
