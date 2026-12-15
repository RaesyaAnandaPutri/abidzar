import React from "react";
import { MapPin } from "lucide-react";
import { InvitationConfig } from "../config/invitation";
import { IslamicStar } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";
import { SectionHeading } from "../components/SectionHeading";

interface LocationProps {
  config: InvitationConfig;
}

export const Location: React.FC<LocationProps> = ({ config }) => {
  const fullAddress = [config.locationName, config.address]
    .filter(Boolean)
    .join(", ");

  return (
    <section
      id="place"
      data-slide
      className="presentation-slide bg-ivory-paper"
    >
      <IslamicStar
        data-scroll-spin
        className="absolute -bottom-16 -left-16 h-56 w-56 text-gold/25"
      />
      <IslamicStar
        data-match="emblem"
        className="absolute -top-20 -right-20 h-[20rem] w-[20rem] text-gold/18"
      />

      <MotionField variant="bottomRight" />

      <div className="slide-scroll px-5 pt-14 pb-20">
        <div className="m-auto w-full max-w-2xl text-center">
        <SectionHeading
          eyebrow="Penunjuk Arah"
          title="Lokasi Acara"
        />

        <div
          data-reveal
          className="mt-6 border border-gold/75 bg-white p-5 shadow-[0_20px_42px_-24px_rgba(89,71,55,0.3)] sm:p-7"
        >
          <div className="relative mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/70 bg-ivory text-brown">
            <span
              data-beacon-ring
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-gold/80"
            />
            <MapPin className="relative z-10 h-5 w-5" aria-hidden="true" />
          </div>

          {config.locationName && (
            <h3 className="font-serif text-2xl font-semibold text-deep">
              {config.locationName}
            </h3>
          )}

          <p
            className={`mt-2 font-serif text-xl leading-relaxed ${
              fullAddress ? "font-medium text-deep" : "italic text-ink-muted"
            }`}
          >
            {fullAddress || "Alamat lengkap lokasi acara segera diumumkan."}
          </p>
        </div>
        </div>
      </div>
    </section>
  );
};
