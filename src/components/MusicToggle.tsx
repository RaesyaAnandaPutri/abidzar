import React from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  visible: boolean;
  isPlaying: boolean;
  hasMusic: boolean;
  onToggle: () => void;
}

export const MusicToggle: React.FC<MusicToggleProps> = ({
  visible,
  isPlaying,
  hasMusic,
  onToggle,
}) => {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
      title={
        !hasMusic
          ? "File musik belum tersedia"
          : isPlaying
          ? "Jeda musik"
          : "Putar musik"
      }
      className="fixed top-[calc(16px+env(safe-area-inset-top,0px))] right-4 z-70 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold bg-deep text-gold shadow-[0_8px_20px_-6px_rgba(89,71,55,0.5)] transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <span className="sr-only">
        {isPlaying ? "Jeda musik latar" : "Putar musik latar"}
      </span>
      {isPlaying ? (
        <span
          className="eq-playing flex h-4 items-end gap-[3px]"
          aria-hidden="true"
        >
          <i className="eq-bar block h-full w-[2.5px] rounded-full bg-gold" />
          <i className="eq-bar block h-full w-[2.5px] rounded-full bg-gold" />
          <i className="eq-bar block h-full w-[2.5px] rounded-full bg-gold" />
        </span>
      ) : hasMusic ? (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 opacity-80" aria-hidden="true" />
      )}
    </button>
  );
};
