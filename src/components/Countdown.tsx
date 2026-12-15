import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../animations/gsap";
import { CountdownValues } from "../hooks/useCountdown";

interface CountdownProps {
  values: CountdownValues;
  variant?: "mini" | "rings";
}

interface UnitDef {
  key: "days" | "hours" | "minutes" | "seconds";
  label: string;
  max: number;
}

const UNITS: UnitDef[] = [
  { key: "days", label: "Hari", max: 30 },
  { key: "hours", label: "Jam", max: 24 },
  { key: "minutes", label: "Menit", max: 60 },
  { key: "seconds", label: "Detik", max: 60 },
];

const AnimatedDigits: React.FC<{ value: string; className?: string }> = ({
  value,
  className = "",
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const prevRef = useRef<string>(value);

  useEffect(() => {
    if (prevRef.current === value) return;
    prevRef.current = value;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    gsap.fromTo(
      el,
      { yPercent: -35, opacity: 0.15, scale: 0.94 },
      {
        yPercent: 0,
        opacity: 1,
        scale: 1,
        duration: 0.38,
        ease: "power3.out",
        overwrite: true,
      }
    );
  }, [value]);

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`}>
      {value}
    </span>
  );
};

export const Countdown: React.FC<CountdownProps> = ({
  values,
  variant = "rings",
}) => {
  const formatUnit = (val: number) =>
    values.isConfigured ? String(val).padStart(2, "0") : "–";

  if (variant === "mini") {
    return (
      <div
        role="timer"
        aria-label="Hitung mundur menuju acara"
        className="mx-auto flex items-center justify-center gap-3 sm:gap-5"
      >
        {UNITS.map((unit, idx) => (
          <React.Fragment key={unit.key}>
            <div className="min-w-[3.1rem] text-center">
              <div className="font-serif text-2xl font-semibold leading-none text-deep sm:text-[1.75rem]">
                <AnimatedDigits value={formatUnit(values[unit.key])} />
              </div>
              <span className="mt-1 block text-[0.68rem] font-medium tracking-[0.12em] uppercase text-ink-muted">
                {unit.label}
              </span>
            </div>
            {idx < UNITS.length - 1 && (
              <span
                aria-hidden="true"
                className="h-5 w-px bg-gold/45"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-lg grid-cols-4 gap-2.5 sm:gap-4">
      {UNITS.map((unit) => {
        const currentVal = values[unit.key];
        const ratio = values.isConfigured
          ? Math.min(currentVal / unit.max, 1)
          : 0;
        const dashOffset = 1 - ratio;

        return (
          <div
            key={unit.key}
            data-ring-unit
            className="relative flex aspect-square flex-col items-center justify-center"
          >
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="rgba(247, 244, 239, 0.03)"
                stroke="rgba(214, 185, 108, 0.22)"
                strokeWidth="2"
              />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#D6B96C"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={dashOffset}
                style={{
                  transition: "stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </svg>
            <AnimatedDigits
              value={formatUnit(currentVal)}
              className="font-serif text-[clamp(1.45rem,5.5vw,2.35rem)] font-semibold leading-none text-ivory"
            />
            <span className="mt-1 text-[0.7rem] font-medium tracking-[0.14em] uppercase text-gold sm:text-xs">
              {unit.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
