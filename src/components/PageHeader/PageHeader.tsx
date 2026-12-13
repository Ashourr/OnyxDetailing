import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  if (!eyebrow && !title && !description && !children) return null;

  return (
    <section className="relative pt-28 pb-12 lg:pt-36 lg:pb-16 bg-onyx-bg overflow-hidden">
      {/* Subtle architectural grid & spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-onyx-grid opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[280px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              {eyebrow}
            </span>
          )}

          {title && (
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-onyx-text">
              {title}
            </h1>
          )}

          {description && (
            <p className="text-base sm:text-lg text-onyx-muted leading-relaxed max-w-2xl">
              {description}
            </p>
          )}

          {children && <div className="mt-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}
