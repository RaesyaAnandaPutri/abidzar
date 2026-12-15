import React, { useEffect, useRef } from "react";
import { MailOpen } from "lucide-react";
import { InvitationConfig } from "../config/invitation";
import { CountdownValues } from "../hooks/useCountdown";
import {
  playCoverOpenTransition,
  setupCoverAnimation,
} from "../animations/gsap";
import { ArchFrame } from "./ArchFrame";
import { Countdown } from "./Countdown";
import { HangingLantern } from "./HangingLantern";
import { IslamicStar } from "./IslamicOrnament";

interface IntroCoverProps {
  config: InvitationConfig;
  guestName: string;
  countdown: CountdownValues;
  isOpen: boolean;
  onOpenComplete: () => void;
  onStartOpen: () => void;
}

const COVER_MOTES = [
  "top-[24%] left-[18%]",
  "top-[36%] right-[16%]",
  "bottom-[28%] left-[14%]",
  "bottom-[22%] right-[20%]",
];

export const IntroCover: React.FC<IntroCoverProps> = ({
  config,
  guestName,
  countdown,
  isOpen,
  onOpenComplete,
  onStartOpen,
}) => {
  const coverRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef(false);

  useEffect(() => {
    if (isOpen || !coverRef.current) return;
    const ctx = setupCoverAnimation(coverRef.current);
    return () => ctx.revert();
  }, [isOpen]);

  if (isOpen) return null;

  const handleOpenClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (openingRef.current || !coverRef.current) return;
    openingRef.current = true;
    onStartOpen();

    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: e.clientX || rect.left + rect.width / 2,
      y: e.clientY || rect.top + rect.height / 2,
    };

    const mainEl = document.getElementById("main-invitation");
    playCoverOpenTransition(coverRef.current, mainEl, origin, onOpenComplete);
  };

  return (
    <div
      ref={coverRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Sampul ${config.eventName}`}
      style={{ clipPath: "circle(150% at 50% 88%)" }}
      className="bg-ivory-paper fixed inset-0 z-60 flex flex-col items-center justify-center overflow-y-auto px-5 pt-20 pb-8 text-center text-deep"
    >
      {/* Thin gold perimeter frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-2.5 border border-gold/75 sm:inset-4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 border border-gold/25 sm:inset-6"
      />

      {/* Ambient rotating Islamic mandala */}
      <IslamicStar
        data-cover-star
        className="absolute top-1/2 left-1/2 h-[min(125vw,660px)] w-[min(125vw,660px)] -translate-x-1/2 -translate-y-1/2 text-gold/22"
      />

      {/* Subtle ambient gold motes */}
      {COVER_MOTES.map((pos, idx) => (
        <span
          key={idx}
          data-gold-mote
          aria-hidden="true"
          className={`pointer-events-none absolute h-1.5 w-1.5 rotate-45 bg-gold/65 ${pos}`}
        />
      ))}

      {/* Hanging lanterns */}
      <HangingLantern
        variant="cover"
        className="absolute top-0 left-[6%] sm:left-[10%]"
      />
      <HangingLantern
        variant="cover"
        sizeClass="w-8 sm:w-10"
        className="absolute top-0 left-1/2 -translate-x-1/2 opacity-90"
      />
      <HangingLantern
        variant="cover"
        className="absolute top-0 right-[6%] sm:right-[10%]"
      />

      {/* Centered Editorial Composition */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <div data-cover-item className="mb-3 w-[clamp(112px,34vw,152px)]">
          <ArchFrame
            src={config.photos.cover}
            alt={`Foto ${config.childName}`}
            priority
          />
        </div>

        <p
          data-cover-item
          className="font-serif text-lg italic tracking-wide text-brown sm:text-xl"
        >
          {config.subtitle}
        </p>

        <div
          data-cover-item
          aria-hidden="true"
          className="font-script mt-1 text-[clamp(3.1rem,13vw,4.7rem)] leading-[0.9] text-brown"
        >
          Khitanan
        </div>

        <h1
          data-cover-item
          className="font-serif -mt-1 text-[clamp(2.5rem,10vw,3.8rem)] font-semibold tracking-[0.14em] uppercase text-deep"
        >
          {config.childName}
        </h1>

        <div data-cover-item className="my-3.5 w-full">
          <Countdown values={countdown} variant="mini" />
        </div>

        <div
          data-cover-item
          className="mb-5 rounded-sm border border-gold/45 bg-white/75 px-5 py-2.5 shadow-xs backdrop-blur-[2px]"
        >
          <p className="text-xs tracking-[0.12em] uppercase text-ink-muted">
            Kepada Yth.
          </p>
          <p className="font-serif mt-0.5 text-xl font-semibold text-deep">
            {guestName}
          </p>
        </div>

        <button
          data-cover-item
          data-magnetic
          type="button"
          onClick={handleOpenClick}
          className="btn-classic shadow-[0_12px_28px_-12px_rgba(89,71,55,0.5)]"
        >
          <MailOpen className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Open Invitation</span>
        </button>
      </div>
    </div>
  );
};
