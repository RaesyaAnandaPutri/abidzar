import { useEffect, useMemo, useRef, useState } from "react";
import { invitation } from "./config/invitation";
import { useCountdown } from "./hooks/useCountdown";
import { useGuestName } from "./hooks/useGuestName";
import { useToast } from "./hooks/useToast";
import {
  getYouTubeId,
  useYouTubeAudio,
  YOUTUBE_PLAYER_ELEMENT_ID,
} from "./hooks/useYouTubeAudio";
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
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  const mainRef = useRef<HTMLElement>(null);

  const guestName = useGuestName();
  const countdown = useCountdown(invitation.eventDate);
  const { message: toastMsg, visible: toastVisible, showToast } = useToast();

  const youtubeId = useMemo(() => getYouTubeId(invitation.musicPath), []);
  const {
    isPlaying: isMusicPlaying,
    play: playMusic,
    pause: pauseMusic,
  } = useYouTubeAudio(youtubeId, invitation.musicStartSeconds);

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

    if (!prefersReducedMotion()) {
      setIsAutoScrolling(true);
      startAutoScroll(() => setIsAutoScrolling(false));
    }

    return () => {
      stopAutoScroll();
      ctx.revert();
    };
  }, [isOpen]);

  const handleStartOpen = () => {
    window.scrollTo(0, 0);
    playMusic();
  };

  const handleOpenComplete = () => {
    setIsOpen(true);
  };

  const handleToggleMusic = () => {
    if (!youtubeId) {
      showToast("Musik latar belum tersedia.");
      return;
    }

    if (isMusicPlaying) pauseMusic();
    else playMusic();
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
      {/* Hidden YouTube player that provides the background music (audio only) */}
      {youtubeId && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 h-[200px] w-[200px] -translate-x-[300%] -translate-y-[300%]"
        >
          <div id={YOUTUBE_PLAYER_ELEMENT_ID} className="h-full w-full" />
        </div>
      )}

      {/* Floating Music & Auto-Scroll Controls */}
      <MusicToggle
        visible={isOpen}
        isPlaying={isMusicPlaying}
        hasMusic={Boolean(youtubeId)}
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
