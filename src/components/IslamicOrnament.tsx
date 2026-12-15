import React from "react";

interface IslamicStarProps {
  className?: string;
  "data-scroll-spin"?: "cw" | "ccw" | boolean;
  "data-hero-star"?: boolean;
  "data-cover-star"?: boolean;
  "data-match"?: string;
}

/**
 * 8-pointed Rub el Hizb geometric Islamic mandala SVG.
 */
export const IslamicStar: React.FC<IslamicStarProps> = ({
  className = "",
  ...rest
}) => (
  <div className={`pointer-events-none select-none ${className}`} aria-hidden="true" {...rest}>
    <svg
      viewBox="0 0 200 200"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.85"
    >
      <rect x="44" y="44" width="112" height="112" />
      <rect x="44" y="44" width="112" height="112" transform="rotate(45 100 100)" />
      <circle cx="100" cy="100" r="64" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="48" />
      <circle cx="100" cy="100" r="24" />
      <rect x="74" y="74" width="52" height="52" transform="rotate(45 100 100)" />
      <circle cx="100" cy="100" r="4" fill="currentColor" opacity="0.65" />
    </svg>
  </div>
);

export const OrnamentalDivider: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <div
    data-divider
    className={`my-3 flex items-center justify-center gap-3 text-gold ${className}`}
    aria-hidden="true"
  >
    <span
      data-divider-line
      className="h-px flex-1 origin-right bg-gradient-to-l from-gold/85 to-transparent"
    />
    <span
      data-divider-diamond
      className="h-2.5 w-2.5 rotate-45 border border-gold bg-gold/25"
    />
    <span
      data-divider-line
      className="h-px flex-1 origin-left bg-gradient-to-r from-gold/85 to-transparent"
    />
  </div>
);
