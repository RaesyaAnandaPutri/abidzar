import React from "react";

interface ArchFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Optional caption or badge inside bottom rim */
  badge?: string;
  /** Enables interactive 3D pointer tilt + specular gold sheen on desktop */
  interactive?: boolean;
}

/**
 * Architectural Islamic arch frame displaying Abi's portrait (`abi.jpeg`)
 * with animated SVG champagne-gold stroke paths, 3D tilt sheen, and parallax-ready photo layer.
 */
export const ArchFrame: React.FC<ArchFrameProps> = ({
  src,
  alt,
  className = "",
  priority = false,
  badge,
  interactive = true,
}) => {
  return (
    <div
      {...(interactive ? { "data-tilt-card": true } : {})}
      className={`relative mx-auto select-none ${className}`}
    >
      {/* Subtle golden halo behind arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-t-full bg-radial from-gold/28 via-gold/8 to-transparent blur-xl"
      />

      {/* Arch photo viewport */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[10px] border border-gold/75 bg-beige/60 p-2 shadow-[0_22px_48px_-20px_rgba(89,71,55,0.38)]">
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[6px] border border-brown/55 bg-beige">
          <img
            data-arch-photo
            src={src}
            alt={alt}
            width={960}
            height={1280}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            className="h-full w-full object-cover object-[50%_18%] will-change-transform"
          />

          {/* Scroll-scrubbed golden light ribbon */}
          <div
            data-arch-sheen
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-18 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 will-change-transform"
          />

          {/* Pointer-reactive specular gold sheen */}
          {interactive && (
            <div
              data-tilt-sheen
              aria-hidden="true"
              className="tilt-sheen pointer-events-none absolute inset-0 opacity-0"
            />
          )}

          {/* Subtle warm ivory-gold vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/35 via-transparent to-gold/10"
          />
        </div>

        {/* Animated SVG stroke overlay */}
        <svg
          viewBox="0 0 210 280"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] overflow-visible"
        >
          <path
            data-arch-draw
            pathLength={1}
            d="M4 276 V105 A101 101 0 0 1 206 105 V276"
            fill="none"
            stroke="#D6B96C"
            strokeWidth="1.8"
          />
          <path
            data-arch-draw
            pathLength={1}
            d="M12 272 V107 A93 93 0 0 1 198 107 V272"
            fill="none"
            stroke="#B18A5A"
            strokeWidth="0.9"
            opacity="0.85"
          />
          <circle cx="105" cy="4" r="3" fill="#D6B96C" />
        </svg>
      </div>

      {badge && (
        <div className="relative z-10 -mt-3.5 mx-auto w-fit max-w-full rounded-sm border border-gold/80 bg-ivory px-3.5 py-1 text-center text-[0.72rem] leading-snug font-medium tracking-[0.14em] uppercase text-deep shadow-sm">
          {badge}
        </div>
      )}
    </div>
  );
};
