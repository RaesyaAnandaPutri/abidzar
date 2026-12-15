import React, { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { InvitationConfig } from "../config/invitation";
import { IslamicStar } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";
import { SectionHeading } from "../components/SectionHeading";

interface LocationProps {
  config: InvitationConfig;
}

export const Location: React.FC<LocationProps> = ({ config }) => {
  const [isMapActive, setIsMapActive] = useState(false);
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

        <div className="mt-5 border border-gold/75 bg-white shadow-[0_20px_42px_-24px_rgba(89,71,55,0.3)]">
          {/* Peta lokasi */}
          <div
            data-reveal
            className="relative h-[clamp(220px,40vh,320px)] w-full overflow-hidden border-b border-gold/40"
          >
            <iframe
              title={`Peta lokasi ${config.locationName}`}
              src={config.mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full border-0"
            />

            {/* Overlay transparan: peta baru aktif setelah diketuk, supaya swipe
                halaman tetap berfungsi di area peta. */}
            {!isMapActive && (
              <div
                role="button"
                tabIndex={0}
                aria-label="Aktifkan peta interaktif"
                onClick={() => setIsMapActive(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsMapActive(true);
                  }
                }}
                className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-1.5 bg-ivory/75 text-brown backdrop-blur-[1px] transition-colors hover:bg-ivory/60"
              >
                <MapPin className="h-5 w-5 text-gold" aria-hidden="true" />
                <span className="text-[0.68rem] font-medium tracking-[0.2em] uppercase">
                  Ketuk untuk menjelajah peta
                </span>
              </div>
            )}
          </div>

          {/* Nama & alamat */}
          <div data-reveal className="px-5 py-4">
            {config.locationName && (
              <h3 className="font-serif text-xl font-semibold text-deep">
                {config.locationName}
              </h3>
            )}

            <p
              className={`mt-1 font-serif text-base leading-relaxed ${
                fullAddress ? "font-medium text-deep" : "italic text-ink-muted"
              }`}
            >
              {fullAddress || "Alamat lengkap lokasi acara segera diumumkan."}
            </p>

            {config.mapDirectionsUrl && (
              <a
                href={config.mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-classic mt-4 shadow-[0_12px_28px_-12px_rgba(89,71,55,0.5)]"
              >
                <Navigation className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Buka di Google Maps</span>
              </a>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
