import React from "react";
import { ArrowDown, Calendar } from "lucide-react";
import { InvitationConfig } from "../config/invitation";
import { goToSection } from "../animations/gsap";
import { ArchFrame } from "../components/ArchFrame";
import { HangingLantern } from "../components/HangingLantern";
import { IslamicStar, OrnamentalDivider } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";

interface HeroProps {
  config: InvitationConfig;
  formattedDate: string | null;
}

const HERO_MOTES = [
  "top-[20%] left-[14%]",
  "top-[32%] right-[12%]",
  "bottom-[24%] left-[22%]",
  "bottom-[20%] right-[18%]",
];

export const Hero: React.FC<HeroProps> = ({ config, formattedDate }) => {
  const handleDetailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    goToSection("event");
  };

  return (
    <section
      id="home"
      data-slide
      className="presentation-slide bg-ivory-paper"
    >
      {/* Shared mandala ornament — morphs (match & move) between slides */}
      <IslamicStar
        data-hero-star
        data-match="emblem"
        className="absolute inset-0 m-auto h-[min(140vw,820px)] w-[min(140vw,820px)] text-gold/28"
      />

      {/* Motion graphics: orbiting diamonds + drifting ornaments */}
      <MotionField variant="center" />

      {/* Ambient floating gold motes */}
      {HERO_MOTES.map((pos, idx) => (
        <span
          key={idx}
          data-gold-mote
          aria-hidden="true"
          className={`pointer-events-none absolute h-1.5 w-1.5 rotate-45 bg-gold/60 ${pos}`}
        />
      ))}

      {/* Hanging lanterns */}
      <HangingLantern
        variant="hero"
        className="absolute top-0 left-[5%] sm:left-[10%]"
      />
      <HangingLantern
        variant="hero"
        className="absolute top-0 right-[5%] sm:right-[10%]"
      />

      <div className="slide-scroll px-5 pt-14 pb-20">
        <div className="m-auto w-full max-w-4xl">
          <div className="grid items-center gap-7 md:grid-cols-[1.05fr_0.95fr] md:gap-10">
          {/* Editorial Copy */}
          <div
            data-hero-copy
            className="order-2 text-center md:order-1 md:text-left"
          >
            <p
              data-hero-item
              lang="ar"
              dir="rtl"
              className="font-arabic mb-3 text-[clamp(1.65rem,5.5vw,2.35rem)] leading-relaxed text-brown"
            >
              {config.arabicGreeting}
            </p>

            <p
              data-hero-item
              className="text-xs font-medium tracking-[0.24em] uppercase text-ink-muted"
            >
              Walimatul Khitan
            </p>

            <div
              data-hero-item
              aria-hidden="true"
              className="font-script mt-1 text-[clamp(3.2rem,12vw,5rem)] leading-[0.88] text-brown"
            >
              Khitanan
            </div>

            <h1
              data-hero-item
              className="font-serif -mt-2 text-[clamp(3rem,12vw,5.25rem)] font-semibold leading-none tracking-[0.08em] text-deep"
            >
              {config.childName}
            </h1>

            <OrnamentalDivider className="mx-auto max-w-[220px] md:mx-0" />

            <p
              data-hero-item
              className="mx-auto max-w-[38ch] text-[0.98rem] leading-relaxed text-deep/90 md:mx-0"
            >
              {config.introMessage}
            </p>

            <div
              data-hero-item
              className="mt-4 inline-flex items-center gap-2 rounded-sm border border-gold/65 bg-white/80 px-4 py-2 text-sm font-medium text-deep shadow-xs"
            >
              <Calendar className="h-4 w-4 text-brown" aria-hidden="true" />
              <span className={formattedDate ? "" : "italic text-ink-muted"}>
                {formattedDate ?? "Tanggal acara segera diumumkan"}
              </span>
            </div>

            <div
              data-hero-item
              className="mt-5 flex justify-center md:justify-start"
            >
              <a
                href="#event"
                data-magnetic
                onClick={handleDetailClick}
                className="btn-classic"
              >
                <span>Lihat Detail Acara</span>
                <ArrowDown className="h-4 w-4 text-gold" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Portrait Showcase using abi.jpeg */}
          <div
            data-hero-portrait
            className="order-1 mx-auto w-[min(62vw,240px)] md:order-2 md:w-[min(100%,300px)]"
          >
            <ArchFrame
              src={config.photos.hero}
              alt={`Potret ${config.childName} mengenakan peci dan baju koko`}
              badge={config.eventName}
              priority
            />
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};