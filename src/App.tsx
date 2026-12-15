import { useEffect, useMemo, useRef, useState } from "react";
import { invitation } from "./config/invitation";
import { useCountdown } from "./hooks/useCountdown";
import { useGuestName } from "./hooks/useGuestName";
import { useToast } from "./hooks/useToast";
import {
  prefersReducedMotion,
  setupPresentation,
  spawnGoldSparks,
  startAutoScroll,
  stopAutoScroll,
} from "./animations/gsap";
import { AutoScrollToggle } from "./components/AutoScrollToggle";
import { IntroCover } from "./components/IntroCover";
import { MusicToggle } from "./components/MusicToggle";
import { Hero } from "./sections/Hero";
import { CountdownSection } from "./sections/CountdownSection";
import { EventDetails } from "./sections/EventDetails";
import { Location } from "./sections/Location";
import { Wishes } from "./sections/Wishes";
import { Footer } from "./sections/Footer";

export function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const guestName = useGuestName();
  const countdown = useCountdown(invitation.eventDate);
  const { message: toastMsg, visible: toastVisible, showToast } = useToast();

  const formattedDate = useMemo(() => {
    if (!invitation.eventDate) return null;
    const parsed = new Date(invitation.eventDate);
    if (Number.isNaN(parsed.getTime())) return null;
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(parsed);
  }, []);

  // Lock page scroll: the cover and the presentation stage both manage their own scrolling
  useEffect(() => {
    document.body.classList.add("cover-locked");
    return () => {
      document.body.classList.remove("cover-locked");
    };
  }, []);

  // Subtle mouse-trail golden sparkles on desktop
  useEffect(() => {
    let lastSpawn = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = Date.now();
      if (now - lastSpawn < 85) return;
      lastSpawn = now;
      spawnGoldSparks(e.clientX, e.clientY, 1);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Initialize the GSAP presentation slides & gentle auto-play once Stage 2 is unlocked
  useEffect(() => {
    if (!isOpen || !mainRef.current) return;

    const ctx = setupPresentation(mainRef.current);

    const autoScrollTimer = window.setTimeout(() => {
      if (prefersReducedMotion()) return;
      setIsAutoScrolling(true);
      startAutoScroll(() => setIsAutoScrolling(false));
    }, 1500);

    return () => {
      window.clearTimeout(autoScrollTimer);
      stopAutoScroll();
      ctx.revert();
    };
  }, [isOpen]);

  const handleStartOpen = () => {
    window.scrollTo(0, 0);
    if (invitation.musicPath && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  };

  const handleOpenComplete = () => {
    setIsOpen(true);
  };

  const handleToggleMusic = () => {
    if (!invitation.musicPath) {
      showToast("File musik latar belum tersedia.");
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => showToast("Musik tidak dapat diputar."));
    } else {
      audio.pause();
      setIsMusicPlaying(false);
    }
  };

  const handleToggleAutoScroll = () => {
    if (isAutoScrolling) {
      stopAutoScroll();
      return;
    }

    if (prefersReducedMotion()) {
      showToast("Gulir otomatis dinonaktifkan karena preferensi gerakan berkurang.");
      return;
    }

    setIsAutoScrolling(true);
    startAutoScroll(() => setIsAutoScrolling(false));
  };

  return (
    <>
      {/* Audio element (never autoplays before user interaction) */}
      <audio
        ref={audioRef}
        src={invitation.musicPath || undefined}
        loop
        preload="none"
      />

      {/* Floating Music & Auto-Scroll Controls */}
      <MusicToggle
        visible={isOpen}
        isPlaying={isMusicPlaying}
        hasMusic={Boolean(invitation.musicPath)}
        onToggle={handleToggleMusic}
      />
      <AutoScrollToggle
        visible={isOpen}
        isScrolling={isAutoScrolling}
        onToggle={handleToggleAutoScroll}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed top-20 left-1/2 z-90 -translate-x-1/2 rounded-sm border border-gold bg-deep px-4 py-2 text-sm text-ivory shadow-lg transition-opacity duration-300 ${toastVisible ? "opacity-100" : "opacity-0"
          }`}
      >
        {toastMsg}
      </div>

      {/* Stage 1: Invitation Cover */}
      <IntroCover
        config={invitation}
        guestName={guestName}
        countdown={countdown}
        isOpen={isOpen}
        onStartOpen={handleStartOpen}
        onOpenComplete={handleOpenComplete}
      />

      {/* Stage 2: Main Full-Screen Presentation */}
      <main
        ref={mainRef}
        id="main-invitation"
        className="presentation-stage"
        inert={!isOpen ? true : undefined}
      >
        <Hero config={invitation} formattedDate={formattedDate} />
        <CountdownSection
          countdown={countdown}
          childName={invitation.childName}
        />
        <EventDetails config={invitation} formattedDate={formattedDate} />
        <Location config={invitation} />
        <Wishes config={invitation} />
        <Footer config={invitation} />
      </main>
    </>
  );
}

export default App;
