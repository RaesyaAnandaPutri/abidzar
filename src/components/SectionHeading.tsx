import React from "react";
import { OrnamentalDivider } from "./IslamicOrnament";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = "center",
}) => {
  const isCentered = align === "center";
  const words = title.trim().split(/\s+/);

  return (
    <header className={isCentered ? "text-center" : "text-left"}>
      {eyebrow && (
        <p
          data-reveal
          className={`mb-1.5 text-[0.68rem] font-medium tracking-[0.22em] uppercase ${
            light ? "text-gold/90" : "text-brown"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        data-word-reveal
        aria-label={title}
        className={`font-serif text-[clamp(1.55rem,4.6vw,2.6rem)] font-semibold leading-[1.1] ${
          light ? "text-gold" : "text-deep"
        }`}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="mr-[0.26em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0"
          >
            <span data-word className="inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </h2>
      <OrnamentalDivider className={isCentered ? "mx-auto max-w-xs" : "max-w-xs"} />
      {subtitle && (
        <p
          data-reveal
          className={`mx-auto mt-1.5 max-w-[44ch] text-[0.86rem] leading-relaxed ${
            light ? "text-ivory/80" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
};
