import React from "react";

export type MotionVariant =
  | "center"
  | "topLeft"
  | "topRight"
  | "bottomLeft"
  | "bottomRight";

interface MotionFieldProps {
  variant?: MotionVariant;
  className?: string;
}

/**
 * Anchor box for the decorative motion-graphics layer. Only plain positioning
 * lives here: GSAP owns the transform of every animated child.
 */
const ANCHORS: Record<MotionVariant, string> = {
  center: "inset-0 m-auto h-[min(92vw,540px)] w-[min(92vw,540px)]",
  topLeft: "-top-24 -left-24 h-[30rem] w-[30rem]",
  topRight: "-top-24 -right-24 h-[30rem] w-[30rem]",
  bottomLeft: "-bottom-24 -left-24 h-[30rem] w-[30rem]",
  bottomRight: "-bottom-24 -right-24 h-[30rem] w-[30rem]",
};

/** Diamonds seated on the rotating orbit ring (offsets are % of the anchor box). */
const ORBIT_DOTS: React.CSSProperties[] = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2;
  return {
    left: `${50 + 46 * Math.cos(angle)}%`,
    top: `${50 + 46 * Math.sin(angle)}%`,
    transform: "translate(-50%, -50%) rotate(45deg)",
  };
});

/** Ornaments that drift and spin around the anchor box. */
const DRIFT_POSITIONS = [
  "top-[4%] left-[16%]",
  "top-[20%] right-[4%]",
  "bottom-[8%] left-[6%]",
  "bottom-[24%] right-[16%]",
];

/** Small stars that twinkle in and out. */
const TWINKLE_POSITIONS = [
  "top-[34%] left-[28%]",
  "bottom-[36%] right-[26%]",
  "top-[56%] right-[14%]",
];

/**
 * Decorative motion-graphics layer: a dashed guide ring counter-rotating against
 * a ring of orbiting diamonds, plus drifting and twinkling gold ornaments.
 * All motion is wired up by `setupPresentation` in the animations module.
 */
export const MotionField: React.FC<MotionFieldProps> = ({
  variant = "center",
  className = "",
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute ${ANCHORS[variant]} ${className}`}
  >
    <div
      data-orbit-reverse
      className="absolute inset-[12%] rounded-full border border-dashed border-gold/25"
    />

    <div data-orbit className="absolute inset-0">
      {ORBIT_DOTS.map((position, idx) => (
        <span
          key={idx}
          style={position}
          className={`absolute border border-gold/60 bg-gold/25 ${
            idx % 2 === 0 ? "h-2 w-2" : "h-1 w-1"
          }`}
        />
      ))}
    </div>

    {DRIFT_POSITIONS.map((position, idx) => (
      <span
        key={idx}
        data-drift-orb
        className={`absolute h-2.5 w-2.5 bg-gold/45 ${position}`}
      />
    ))}

    {TWINKLE_POSITIONS.map((position, idx) => (
      <span
        key={idx}
        data-twinkle
        className={`absolute h-1.5 w-1.5 bg-gold/70 ${position}`}
      />
    ))}
  </div>
);
