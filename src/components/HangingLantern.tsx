import React, { useId } from "react";
import { pulseLantern } from "../animations/gsap";

interface HangingLanternProps {
  className?: string;
  sizeClass?: string;
  variant?: "cover" | "hero";
}

/**
 * Interactive ornamental Islamic hanging lantern with warm candle glow and sway physics.
 */
export const HangingLantern: React.FC<HangingLanternProps> = ({
  className = "",
  sizeClass = "w-10 sm:w-12 md:w-14",
  variant = "cover",
}) => {
  const glowId = useId();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    pulseLantern(e.currentTarget);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      data-lantern
      {...(variant === "hero" ? { "data-hero-lantern": true } : {})}
      aria-label="Lentera hias, ketuk untuk menyalakan kilau"
      className={`origin-top cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-gold ${sizeClass} ${className}`}
    >
      <svg
        viewBox="0 0 60 154"
        className="block h-auto w-full overflow-visible drop-shadow-[0_6px_12px_rgba(89,71,55,0.16)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#FFF8D9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D6B96C" stopOpacity="0.15" />
          </radialGradient>
        </defs>
        {/* Chain / cord */}
        <path d="M30 0v30" stroke="#B18A5A" strokeWidth="1.4" />
        <circle cx="30" cy="31" r="2.2" fill="#D6B96C" stroke="#B18A5A" strokeWidth="1" />
        {/* Dome cap */}
        <path d="M20 43a10 10 0 0 1 20 0z" fill="#B18A5A" />
        <path d="M16 43h28l5 16v35l-5 16H16l-5-16V59z" fill="#D6B96C" stroke="#B18A5A" strokeWidth="1.4" />
        {/* Inner lattice */}
        <path d="M16 59h28M16 94h28" stroke="#B18A5A" strokeWidth="1" opacity="0.7" />
        {/* Warm glowing window */}
        <path
          data-lantern-glow
          d="M23 94V72a7 7 0 0 1 14 0v22z"
          fill={`url(#${glowId})`}
          opacity="0.65"
        />
        {/* Base & finial tassel */}
        <path d="M18 110h24l-4 8H22z" fill="#B18A5A" />
        <path d="M30 118v24" stroke="#B18A5A" strokeWidth="1.4" />
        <circle cx="30" cy="146" r="4" fill="#D6B96C" stroke="#B18A5A" strokeWidth="1.2" />
      </svg>
    </button>
  );
};
