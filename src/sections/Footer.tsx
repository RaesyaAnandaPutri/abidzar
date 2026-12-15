import React from "react";
import { InvitationConfig } from "../config/invitation";
import { IslamicStar, OrnamentalDivider } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";

interface FooterProps {
  config: InvitationConfig;
}

export const Footer: React.FC<FooterProps> = ({ config }) => {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      data-slide
      className="presentation-slide bg-deep-sanctuary border-t border-gold/40 text-center text-ivory"
    >
      <IslamicStar
        data-match="emblem"
        className="absolute -top-24 -left-24 h-[18rem] w-[18rem] text-gold/16"
      />

      <MotionField variant="topRight" />

      <div className="slide-scroll px-5 pt-14 pb-20">
        <div className="m-auto w-full max-w-lg">
        <p
          aria-hidden="true"
          className="font-script text-5xl leading-none text-gold"
        >
          {config.eventName}
        </p>
        <OrnamentalDivider className="mx-auto max-w-[200px]" />
        <p className="font-serif text-lg italic text-ivory/90">
          Terima kasih atas doa restu dan perhatian Bapak/Ibu/Saudara/i.
        </p>
        <p className="mt-3 text-xs tracking-[0.14em] uppercase text-ivory/65">
          © {year} Keluarga Syarifudin & Iis Fatmawati
        </p>
        </div>
      </div>
    </footer>
  );
};
