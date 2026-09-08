import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  text,
  light = false,
  align = "left",
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div
      data-reveal
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} mb-12 sm:mb-16`}
    >
      <div
        className={`flex items-center gap-4 mb-5 ${align === "center" ? "justify-center" : ""}`}
      >
        {index && (
          <span
            className={`display text-sm px-3 py-1.5 ${
              light ? "bg-white text-brand-800" : "bg-brand-800 text-white"
            }`}
          >
            {index}
          </span>
        )}
        {eyebrow && (
          <span className={`eyebrow ${light ? "text-brand-200" : "text-brand-600"}`}>
            {eyebrow}
          </span>
        )}
      </div>
      <h2 className={`h-section ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && (
        <p
          className={`mt-5 text-[1.0625rem] leading-relaxed ${
            light ? "text-brand-100" : "text-muted"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
