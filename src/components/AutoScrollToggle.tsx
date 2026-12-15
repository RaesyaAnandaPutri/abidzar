import React from "react";
import { ChevronsDown, Pause } from "lucide-react";

interface AutoScrollToggleProps {
  visible: boolean;
  isScrolling: boolean;
  onToggle: () => void;
}

export const AutoScrollToggle: React.FC<AutoScrollToggleProps> = ({
  visible,
  isScrolling,
  onToggle,
}) => {
  if (!visible) return null;

  return (
    <div
      data-autoscroll-bar
      role="region"
      aria-label="Kontrol gulir otomatis"
      className="fixed top-[calc(70px+env(safe-area-inset-top,0px))] right-4 z-70 flex h-11 items-center rounded-full border border-gold bg-deep/95 px-1.5 text-ivory shadow-[0_10px_24px_-8px_rgba(89,71,55,0.55)] backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isScrolling}
        aria-label={isScrolling ? "Jeda gulir otomatis" : "Mulai gulir otomatis"}
        title={isScrolling ? "Jeda gulir otomatis" : "Mulai gulir otomatis"}
        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/65 bg-deep text-gold transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {isScrolling ? (
          <Pause className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
        ) : (
          <ChevronsDown className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};
