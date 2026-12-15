import React from "react";
import { Countdown } from "../components/Countdown";
import { IslamicStar } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";
import { SectionHeading } from "../components/SectionHeading";
import { CountdownValues } from "../hooks/useCountdown";

interface CountdownSectionProps {
  countdown: CountdownValues;
  childName: string;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  countdown,
  childName,
}) => {
  const statusText = !countdown.isConfigured
    ? "Hitung mundur akan berjalan otomatis setelah tanggal acara diisi oleh keluarga."
    : countdown.isPast
    ? "Acara telah berlalu. Terima kasih atas doa dan kehadiran Anda."
    : "Semoga seluruh rangkaian acara berjalan lancar dan penuh keberkahan.";

  const marqueePrimary = `Khitanan ${childName}  ✦  Walimatul Khitan  ✦  Mohon Doa Restu  ✦  `;
  const marqueeSecondary = `BISMILLAHIRRAHMANIRRAHIM  •  DOA RESTU KELUARGA  •  SYUKURAN KHITANAN ${childName.toUpperCase()}  •  `;

  return (
    <section
      id="countdown"
      data-slide
      className="presentation-slide bg-deep-sanctuary text-center text-ivory"
    >
      <IslamicStar
        data-match="emblem"
        className="absolute -top-14 -right-16 h-56 w-56 text-gold/22"
      />
      <IslamicStar
        data-scroll-spin="ccw"
        className="absolute -bottom-16 -left-16 h-48 w-48 text-gold/18"
      />

      <MotionField variant="topLeft" />

      <div className="slide-scroll px-5 pt-14 pb-28">
        <div className="m-auto w-full max-w-2xl">
          <SectionHeading
            eyebrow="Menghitung Hari"
            title="Menuju Hari Bahagia"
            light
          />

          <div className="mt-6">
            <Countdown values={countdown} variant="rings" />
          </div>

          <p className="mx-auto mt-5 max-w-md font-serif text-lg italic text-ivory/85">
            {statusText}
          </p>
        </div>
      </div>

      {/* Dual-Row Counter-Scrolling Kinetic Marquee Band */}
      <div
        data-marquee-wrap
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-gold/80 bg-beige py-3 text-deep select-none"
      >
        <div
          data-marquee-track
          className="flex w-max whitespace-nowrap font-serif text-2xl italic font-medium tracking-wide will-change-transform sm:text-[1.75rem]"
        >
          <span className="pr-2">{marqueePrimary.repeat(4)}</span>
          <span className="pr-2">{marqueePrimary.repeat(4)}</span>
        </div>

        <div
          data-marquee-track-reverse
          className="mt-1 flex w-max whitespace-nowrap text-[0.7rem] font-medium tracking-[0.26em] text-brown/90 will-change-transform"
        >
          <span className="pr-2">{marqueeSecondary.repeat(4)}</span>
          <span className="pr-2">{marqueeSecondary.repeat(4)}</span>
        </div>
      </div>
    </section>
  );
};
