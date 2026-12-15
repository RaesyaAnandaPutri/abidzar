import React from "react";
import { CalendarDays, Clock, MapPin, Sparkles } from "lucide-react";
import { InvitationConfig } from "../config/invitation";
import { IslamicStar } from "../components/IslamicOrnament";
import { MotionField } from "../components/MotionField";
import { SectionHeading } from "../components/SectionHeading";

interface EventDetailsProps {
  config: InvitationConfig;
  formattedDate: string | null;
}

const PLACEHOLDER = "Segera diumumkan";

export const EventDetails: React.FC<EventDetailsProps> = ({
  config,
  formattedDate,
}) => {
  const timeRange = config.startTime
    ? config.endTime
      ? `${config.startTime} – ${config.endTime}`
      : config.startTime
    : "";

  const venue = [config.locationName, config.address].filter(Boolean).join(", ");

  const rows = [
    {
      label: "Acara",
      value: config.eventName,
      icon: Sparkles,
      isPlaceholder: false,
    },
    {
      label: "Hari & Tanggal",
      value: formattedDate || PLACEHOLDER,
      icon: CalendarDays,
      isPlaceholder: !formattedDate,
    },
    {
      label: "Waktu",
      value: timeRange || PLACEHOLDER,
      icon: Clock,
      isPlaceholder: !timeRange,
    },
    {
      label: "Tempat",
      value: venue || PLACEHOLDER,
      icon: MapPin,
      isPlaceholder: !venue,
    },
  ];

  return (
    <section id="event" data-slide className="presentation-slide bg-ivory-paper">
      <IslamicStar
        data-match="emblem"
        className="absolute -bottom-24 -left-24 h-[18rem] w-[18rem] text-gold/18"
      />

      <MotionField variant="topRight" />

      <div className="slide-scroll px-5 pt-14 pb-20">
        <div className="m-auto w-full max-w-2xl">
        <SectionHeading
          eyebrow="Rangkaian Syukuran"
          title="Detail Acara"
          subtitle="Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kehormatan serta kebahagiaan bagi keluarga kami."
        />

        {/* Editorial double-bordered invitation sheet */}
        <div
          data-reveal
          data-sheet-card
          className="relative mt-7 border border-gold bg-white p-1.5 shadow-[0_24px_50px_-28px_rgba(89,71,55,0.35)]"
        >
          {/* Animated gold corner diamond flourishes */}
          <span
            data-corner-ornament
            aria-hidden="true"
            className="absolute -top-1.5 -left-1.5 h-3 w-3 rotate-45 border border-gold bg-ivory"
          />
          <span
            data-corner-ornament
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 h-3 w-3 rotate-45 border border-gold bg-ivory"
          />
          <span
            data-corner-ornament
            aria-hidden="true"
            className="absolute -bottom-1.5 -left-1.5 h-3 w-3 rotate-45 border border-gold bg-ivory"
          />
          <span
            data-corner-ornament
            aria-hidden="true"
            className="absolute -bottom-1.5 -right-1.5 h-3 w-3 rotate-45 border border-gold bg-ivory"
          />
          <div className="border border-gold/65">
            <dl className="divide-y divide-gold/35">
              {rows.map(({ label, value, icon: Icon, isPlaceholder }) => (
                <div
                  key={label}
                  data-sheet-row
                  className="grid grid-cols-1 gap-1.5 px-5 py-3.5 transition-colors duration-200 hover:bg-ivory/50 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-4 sm:px-7 sm:py-4"
                >
                  <dt className="flex items-center gap-2 font-serif text-lg font-semibold italic text-brown">
                    <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{label}</span>
                  </dt>
                  <dd
                    className={`m-0 text-[0.98rem] leading-relaxed ${
                      isPlaceholder
                        ? "italic text-ink-muted/80"
                        : "font-medium text-deep"
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
