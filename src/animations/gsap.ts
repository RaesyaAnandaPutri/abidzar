import gsap from "gsap";

let activeAutoScrollStop: (() => void) | null = null;
let presentationGoto: ((sectionId: string) => boolean) | null = null;
let presentationAdvance: (() => boolean) | null = null;

/** Fixed dwell time (ms) each slide rests on screen before auto-advancing. */
export const AUTO_SCROLL_DWELL_MS = 3000;

/** Fixed duration (seconds) of the popup transition between two slides. */
export const AUTO_SCROLL_TRANSITION_SECONDS = 0.5;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Stops the active auto-play and cleans up its interrupt listeners.
 */
export function stopAutoScroll(): void {
  activeAutoScrollStop?.();
}

/**
 * Auto-plays the invitation in presentation mode. Each slide rests for a fixed
 * dwell (AUTO_SCROLL_DWELL_MS) on screen, then advances to the next slide with a
 * popup transition, and stops once the last slide is reached. Pauses
 * automatically when the user scrolls, touches, presses navigation keys, or
 * focuses a form field.
 */
export function startAutoScroll(onStop?: () => void): () => void {
  stopAutoScroll();

  if (
    prefersReducedMotion() ||
    typeof window === "undefined" ||
    !presentationAdvance
  ) {
    onStop?.();
    return () => {};
  }

  let stopped = false;
  let dwellTimer: number | null = null;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    activeAutoScrollStop = null;
    window.removeEventListener("wheel", handleWheelInterrupt);
    window.removeEventListener("touchstart", handleTouchInterrupt);
    window.removeEventListener("keydown", handleKeyInterrupt);
    document.removeEventListener("focusin", handleFocusInterrupt);
    if (dwellTimer !== null) window.clearTimeout(dwellTimer);
    dwellTimer = null;
    onStop?.();
  };

  const handleWheelInterrupt = () => stop();

  const handleTouchInterrupt = (e: TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("[data-autoscroll-bar]")) return;
    stop();
  };

  const handleKeyInterrupt = (e: KeyboardEvent) => {
    if (
      ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(
        e.key
      )
    ) {
      stop();
    }
  };

  const handleFocusInterrupt = (e: FocusEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
      stop();
    }
  };

  activeAutoScrollStop = stop;

  window.addEventListener("wheel", handleWheelInterrupt, { passive: true });
  window.addEventListener("touchstart", handleTouchInterrupt, { passive: true });
  window.addEventListener("keydown", handleKeyInterrupt);
  document.addEventListener("focusin", handleFocusInterrupt);

  const step = () => {
    if (stopped) return;
    if (!presentationAdvance?.()) {
      stop();
      return;
    }
    dwellTimer = window.setTimeout(step, AUTO_SCROLL_DWELL_MS);
  };

  // Rest on the current slide for a full dwell before the first transition.
  dwellTimer = window.setTimeout(step, AUTO_SCROLL_DWELL_MS);

  return stop;
}

/**
 * Shows a section by id. Uses the presentation controller when Stage 2 is
 * active, otherwise falls back to native smooth scrolling.
 */
export function goToSection(sectionId: string): void {
  const cleanId = sectionId.replace(/^#/, "");
  if (presentationGoto?.(cleanId)) return;

  const target = document.getElementById(cleanId);
  target?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

/**
 * Spawns subtle champagne-gold diamond sparkles at screen coordinates.
 */
export function spawnGoldSparks(x: number, y: number, count = 12): void {
  if (prefersReducedMotion() || typeof document === "undefined") return;

  for (let i = 0; i < count; i++) {
    const spark = document.createElement("span");
    spark.className = "gold-spark";
    spark.setAttribute("aria-hidden", "true");
    document.body.appendChild(spark);

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.65;
    const distance = (count > 1 ? 26 : 12) + Math.random() * (count > 1 ? 62 : 18);
    const size = count > 1 ? 6 + Math.random() * 4 : 4.5 + Math.random() * 2.5;

    gsap.set(spark, {
      width: size,
      height: size,
      x: x - size / 2,
      y: y - size / 2,
      rotation: 45,
      scale: 0.9,
      opacity: 1,
    });

    gsap.to(spark, {
      x: x + Math.cos(angle) * distance - size / 2,
      y: y + Math.sin(angle) * distance + (count > 1 ? 10 : 18) - size / 2,
      rotation: 225,
      scale: 0,
      opacity: 0,
      duration: 0.78 + Math.random() * 0.35,
      ease: "power2.out",
      onComplete: () => spark.remove(),
    });
  }
}

/**
 * Continuous gentle pendulum sway and warm candle glow on a lantern element.
 */
export function startLanternAmbient(el: HTMLElement, index: number): void {
  if (prefersReducedMotion()) return;

  const swayAngle = 3.2 + (index % 2) * 0.9;
  gsap.fromTo(
    el,
    { rotation: -swayAngle },
    {
      rotation: swayAngle,
      duration: 2.6 + index * 0.35,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    }
  );

  const glow = el.querySelector<SVGElement>("[data-lantern-glow]");
  if (glow) {
    gsap.fromTo(
      glow,
      { opacity: 0.45 },
      {
        opacity: 0.95,
        duration: 1.3 + index * 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }
    );
  }
}

/**
 * Interactive click/tap response for hanging lanterns.
 */
export function pulseLantern(el: HTMLElement): void {
  if (prefersReducedMotion()) return;

  const rect = el.getBoundingClientRect();
  spawnGoldSparks(rect.left + rect.width / 2, rect.bottom - 20, 14);

  const glow = el.querySelector<SVGElement>("[data-lantern-glow]");
  const tl = gsap.timeline();
  tl.to(el, {
    rotation: 14,
    duration: 0.24,
    ease: "power2.out",
    overwrite: "auto",
  });
  if (glow) {
    tl.to(glow, { opacity: 1, duration: 0.12 }, 0);
  }
  tl.to(el, {
    rotation: 0,
    duration: 1.5,
    ease: "elastic.out(1, 0.28)",
  });
}

/**
 * Lightweight GPU-composited floating gold motes inside a container.
 */
function animateAmbientMotes(rootEl: HTMLElement): void {
  const motes = rootEl.querySelectorAll<HTMLElement>("[data-gold-mote]");
  motes.forEach((mote, i) => {
    const driftY = -16 - (i % 3) * 8;
    const driftX = (i % 2 === 0 ? 1 : -1) * (8 + (i % 3) * 5);

    gsap.fromTo(
      mote,
      { y: 0, x: 0, opacity: 0.18, scale: 0.85 },
      {
        y: driftY,
        x: driftX,
        opacity: 0.72,
        scale: 1.15,
        duration: 3.4 + (i % 4) * 0.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.35,
      }
    );
  });
}

/**
 * Motion-graphics layer: a dashed guide ring counter-rotating against a ring of
 * orbiting diamonds, plus drifting and twinkling gold ornaments.
 */
function animateMotionFields(rootEl: HTMLElement): void {
  if (prefersReducedMotion()) return;

  rootEl.querySelectorAll<HTMLElement>("[data-orbit]").forEach((orbit, i) => {
    gsap.to(orbit, {
      rotation: 360,
      duration: 26 + i * 5,
      repeat: -1,
      ease: "none",
    });
  });

  rootEl
    .querySelectorAll<HTMLElement>("[data-orbit-reverse]")
    .forEach((ring, i) => {
      gsap.to(ring, {
        rotation: -360,
        duration: 42 + i * 6,
        repeat: -1,
        ease: "none",
      });
    });

  rootEl.querySelectorAll<HTMLElement>("[data-drift-orb]").forEach((orb, i) => {
    const dir = i % 2 === 0 ? 1 : -1;

    gsap.fromTo(
      orb,
      { x: -14 * dir, y: 16, rotation: 0, opacity: 0.3, scale: 0.85 },
      {
        x: 16 * dir,
        y: -18,
        rotation: 200 * dir,
        opacity: 0.85,
        scale: 1.1,
        duration: 4.6 + (i % 4) * 0.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.45,
      }
    );
  });

  rootEl.querySelectorAll<HTMLElement>("[data-twinkle]").forEach((star, i) => {
    gsap.fromTo(
      star,
      { scale: 0.55, opacity: 0.2, rotation: 45 },
      {
        scale: 1.15,
        opacity: 0.9,
        rotation: 225,
        duration: 1.5 + (i % 3) * 0.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.35,
      }
    );
  });
}

/**
 * Binds subtle 3D perspective tilt + specular golden sheen via gsap.quickTo (desktop mouse only).
 * Returns a cleanup callback for gsap.context().
 */
function bindInteractiveTilt(rootEl: HTMLElement): () => void {
  if (typeof window === "undefined") return () => {};
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover) return () => {};

  const cards = rootEl.querySelectorAll<HTMLElement>("[data-tilt-card]");
  const cleanups: Array<() => void> = [];

  cards.forEach((card) => {
    gsap.set(card, { transformPerspective: 900, transformStyle: "preserve-3d" });
    const rxTo = gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3.out" });
    const ryTo = gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3.out" });
    const sheenEl = card.querySelector<HTMLElement>("[data-tilt-sheen]");
    const sheenOpacityTo = sheenEl
      ? gsap.quickTo(sheenEl, "opacity", { duration: 0.35, ease: "power2.out" })
      : null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rxTo(-ny * 7.5);
      ryTo(nx * 7.5);
      if (sheenEl && sheenOpacityTo) {
        sheenEl.style.setProperty("--sheen-x", `${(nx + 0.5) * 100}%`);
        sheenEl.style.setProperty("--sheen-y", `${(ny + 0.5) * 100}%`);
        sheenOpacityTo(0.85);
      }
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
      sheenOpacityTo?.(0);
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);

    cleanups.push(() => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Binds subtle magnetic cursor pull + tactile press rebound on primary CTAs.
 */
function bindMagneticButtons(rootEl: HTMLElement): () => void {
  if (typeof window === "undefined") return () => {};
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const buttons = rootEl.querySelectorAll<HTMLElement>("[data-magnetic]");
  const cleanups: Array<() => void> = [];

  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      if (!canHover || e.pointerType !== "mouse") return;
      if (btn.getAttribute("aria-disabled") === "true") return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      xTo(dx);
      yTo(dy);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    const onDown = () => {
      if (btn.getAttribute("aria-disabled") === "true") return;
      gsap.fromTo(
        btn,
        { scale: 0.96 },
        { scale: 1, duration: 0.42, ease: "back.out(3)", overwrite: "auto" }
      );
    };

    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    btn.addEventListener("pointerdown", onDown);

    cleanups.push(() => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
      btn.removeEventListener("pointerdown", onDown);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/**
 * Stage 1 Cover entrance choreography.
 */
export function setupCoverAnimation(coverEl: HTMLElement): gsap.Context {
  return gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lanterns = coverEl.querySelectorAll<HTMLElement>("[data-lantern]");
      const draws = coverEl.querySelectorAll<SVGGeometryElement>("[data-arch-draw]");
      const archImg = coverEl.querySelector<HTMLElement>("[data-arch-photo]");
      const items = coverEl.querySelectorAll<HTMLElement>("[data-cover-item]");
      const star = coverEl.querySelector<HTMLElement>("[data-cover-star]");

      gsap.set(draws, { strokeDasharray: 1, strokeDashoffset: 1 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (lanterns.length > 0) {
        tl.from(lanterns, {
          yPercent: -115,
          opacity: 0,
          duration: 1.35,
          stagger: 0.14,
          ease: "elastic.out(1, 0.65)",
        });
        lanterns.forEach((lantern, idx) => startLanternAmbient(lantern, idx));
      }

      if (star) {
        gsap.to(star, {
          rotation: 360,
          duration: 90,
          repeat: -1,
          ease: "none",
        });
      }

      if (draws.length > 0) {
        tl.to(
          draws,
          {
            strokeDashoffset: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: "power2.inOut",
          },
          0.1
        );
      }

      if (archImg) {
        tl.fromTo(
          archImg,
          { scale: 1.15, opacity: 0.12 },
          { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" },
          0.2
        );
      }

      if (items.length > 0) {
        tl.from(
          items,
          {
            y: 26,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
          },
          0.35
        );
      }

      animateAmbientMotes(coverEl);
      const cleanupTilt = bindInteractiveTilt(coverEl);
      const cleanupMag = bindMagneticButtons(coverEl);

      return () => {
        cleanupTilt();
        cleanupMag();
      };
    });
  }, coverEl);
}

/**
 * Transitions out the cover with a circular iris wipe and choreographs Hero entrance.
 */
export function playCoverOpenTransition(
  coverEl: HTMLElement,
  mainEl: HTMLElement | null,
  origin: { x: number; y: number },
  onComplete: () => void
): void {
  if (prefersReducedMotion()) {
    onComplete();
    return;
  }

  spawnGoldSparks(origin.x, origin.y, 18);

  const tl = gsap.timeline({
    onComplete: () => {
      onComplete();
    },
  });

  tl.to(coverEl, {
    clipPath: "circle(0% at 50% 88%)",
    duration: 1.18,
    ease: "power3.inOut",
  });

  if (mainEl) {
    const heroItems = mainEl.querySelectorAll<HTMLElement>("[data-hero-item]");
    const heroLanterns = mainEl.querySelectorAll<HTMLElement>("[data-hero-lantern]");
    const heroDraws = mainEl.querySelectorAll<SVGGeometryElement>("#home [data-arch-draw]");
    const heroPhoto = mainEl.querySelector<HTMLElement>("#home [data-arch-photo]");
    const heroCue = mainEl.querySelector<HTMLElement>("[data-scroll-cue]");

    if (heroDraws.length > 0) {
      gsap.set(heroDraws, { strokeDasharray: 1, strokeDashoffset: 1 });
    }

    if (heroItems.length > 0) {
      tl.from(
        heroItems,
        {
          y: 34,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.65"
      );
    }

    if (heroPhoto) {
      tl.fromTo(
        heroPhoto,
        { scale: 1.14, opacity: 0.2 },
        { scale: 1, opacity: 1, duration: 1.25, ease: "power2.out" },
        "-=0.85"
      );
    }

    if (heroDraws.length > 0) {
      tl.to(
        heroDraws,
        {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.18,
          ease: "power2.inOut",
        },
        "-=0.9"
      );
    }

    if (heroLanterns.length > 0) {
      tl.from(
        heroLanterns,
        {
          yPercent: -115,
          opacity: 0,
          duration: 1.3,
          stagger: 0.15,
          ease: "elastic.out(1, 0.62)",
        },
        "-=0.95"
      );
    }

    if (heroCue) {
      tl.from(
        heroCue,
        { y: -10, opacity: 0, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      );
    }
  }
}

interface SlideMatch {
  from: HTMLElement;
  to: HTMLElement;
  fromRect: DOMRect;
  toRect: DOMRect;
}

/**
 * Pairs up elements that carry the same `data-match` key across two slides so
 * they can travel (FLIP) from their old home to their new one.
 */
function collectSlideMatches(
  prev: HTMLElement,
  next: HTMLElement
): SlideMatch[] {
  const matches: SlideMatch[] = [];

  prev.querySelectorAll<HTMLElement>("[data-match]").forEach((from) => {
    const key = from.dataset.match;
    if (!key) return;

    const to = next.querySelector<HTMLElement>(`[data-match="${key}"]`);
    if (!to) return;

    const fromRect = from.getBoundingClientRect();
    const toRect = to.getBoundingClientRect();
    if (toRect.width === 0 || toRect.height === 0) return;

    matches.push({ from, to, fromRect, toRect });
  });

  return matches;
}

/** Blocks that cascade into view (y + fade) whenever a slide becomes active. */
const SLIDE_ENTRANCE_SELECTOR = [
  "[data-hero-item]",
  "[data-hero-portrait]",
  "[data-reveal]",
  "[data-sheet-row]",
  "[data-ring-unit]",
].join(",");

/**
 * Parks a slide's entrance targets in their "about to arrive" state so they do
 * not flash at their final position while the morph transition plays.
 */
function primeSlideEntrance(slideEl: HTMLElement): void {
  slideEl.querySelectorAll<HTMLElement>("[data-word]").forEach((word) => {
    gsap.set(word, { yPercent: 115 });
  });
  slideEl.querySelectorAll<HTMLElement>(SLIDE_ENTRANCE_SELECTOR).forEach((el) => {
    gsap.set(el, { autoAlpha: 0, y: 22 });
  });
  // Corner flourishes use a Tailwind rotate; fade them only to keep transforms clean.
  slideEl
    .querySelectorAll<HTMLElement>("[data-corner-ornament]")
    .forEach((el) => gsap.set(el, { autoAlpha: 0 }));
}

/**
 * Cascades a slide's headline words and content blocks into view.
 */
function playSlideEntrance(slideEl: HTMLElement): void {
  const words = slideEl.querySelectorAll<HTMLElement>("[data-word]");
  const blocks = slideEl.querySelectorAll<HTMLElement>(SLIDE_ENTRANCE_SELECTOR);
  const corners = slideEl.querySelectorAll<HTMLElement>("[data-corner-ornament]");

  if (words.length === 0 && blocks.length === 0 && corners.length === 0) return;

  const tl = gsap.timeline();

  if (blocks.length > 0) {
    tl.to(
      blocks,
      { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.07, ease: "power3.out" },
      0
    );
  }
  if (corners.length > 0) {
    tl.to(
      corners,
      { autoAlpha: 1, duration: 0.45, stagger: 0.08, ease: "power2.out" },
      0.1
    );
  }
  if (words.length > 0) {
    tl.to(
      words,
      { yPercent: 0, duration: 0.7, stagger: 0.05, ease: "power3.out" },
      0.05
    );
  }
}

/**
 * Stage 2 presentation controller. Every `[data-slide]` becomes a full-screen
 * panel stacked inside the stage; only one panel is shown at a time. Panels
 * cross-fade while elements sharing a `data-match` key morph (match & move)
 * from their old position/size to their new one. Registers the
 * `presentationGoto` / `presentationAdvance` bridges used by the CTA buttons and
 * the auto-play, wires up left/right swipe navigation, and runs the ambient
 * motion (lanterns, motes, marquee, pulse).
 */
export function setupPresentation(stageEl: HTMLElement): gsap.Context {
  return gsap.context(() => {
    const slides = Array.from(
      stageEl.querySelectorAll<HTMLElement>("[data-slide]")
    );
    if (slides.length === 0) return;

    const slideIds = slides.map((slide) => slide.id);
    const reduce = prefersReducedMotion();
    let currentIndex = 0;
    let transitioning = false;

    // ---- Ambient motion that plays for the whole presentation ----
    slides.forEach((slide) => {
      slide
        .querySelectorAll<HTMLElement>("[data-lantern]")
        .forEach((lantern, idx) => startLanternAmbient(lantern, idx));
    });

    animateAmbientMotes(stageEl);
    animateMotionFields(stageEl);

    stageEl.querySelectorAll<HTMLElement>("[data-scroll-spin]").forEach((el) => {
      const ccw = el.dataset.scrollSpin === "ccw";
      gsap.to(el, {
        rotation: ccw ? -360 : 360,
        duration: 70,
        repeat: -1,
        ease: "none",
      });
    });

    const primaryTrack = stageEl.querySelector<HTMLElement>("[data-marquee-track]");
    const reverseTrack = stageEl.querySelector<HTMLElement>(
      "[data-marquee-track-reverse]"
    );
    if (primaryTrack) {
      gsap.to(primaryTrack, {
        xPercent: -50,
        duration: 24,
        repeat: -1,
        ease: "none",
      });
    }
    if (reverseTrack) {
      gsap.fromTo(
        reverseTrack,
        { xPercent: -50 },
        { xPercent: 0, duration: 28, repeat: -1, ease: "none" }
      );
    }

    const beaconRing = stageEl.querySelector<HTMLElement>("[data-beacon-ring]");
    if (beaconRing) {
      gsap.fromTo(
        beaconRing,
        { scale: 0.95, opacity: 0.65 },
        {
          scale: 1.65,
          opacity: 0,
          duration: 1.9,
          repeat: -1,
          ease: "power2.out",
        }
      );
    }

    const cleanupTilt = bindInteractiveTilt(stageEl);
    const cleanupMag = bindMagneticButtons(stageEl);

    // ---- Slide swapping ----
    const showSlide = (index: number, animate: boolean): boolean => {
      if (index < 0 || index >= slides.length) return false;
      if (index === currentIndex) return true;
      if (transitioning) return false;

      const prev = slides[currentIndex];
      const next = slides[index];
      currentIndex = index;

      if (!animate || reduce) {
        stageEl.querySelectorAll<HTMLElement>("[data-match]").forEach((el) => {
          gsap.set(el, { autoAlpha: 1, x: 0, y: 0, scale: 1 });
        });
        slides.forEach((slide, i) => {
          gsap.set(slide, {
            autoAlpha: i === index ? 1 : 0,
            scale: 1,
            zIndex: i === index ? 2 : 1,
          });
        });
        next.querySelectorAll<HTMLElement>("[data-word]").forEach((word) => {
          gsap.set(word, { yPercent: 0 });
        });
        next
          .querySelectorAll<HTMLElement>(
            `${SLIDE_ENTRANCE_SELECTOR},[data-corner-ornament]`
          )
          .forEach((el) => gsap.set(el, { autoAlpha: 1, y: 0 }));
        return true;
      }

      transitioning = true;
      primeSlideEntrance(next);

      // Keep the outgoing panel on top so it veils the incoming one while both
      // settle; the shared ornaments travel underneath it.
      gsap.set(prev, { zIndex: 2, autoAlpha: 1, scale: 1 });
      gsap.set(next, { zIndex: 1, autoAlpha: 1, scale: 1 });

      // Restore ornaments hidden by an earlier swap so they can be measured.
      next.querySelectorAll<HTMLElement>("[data-match]").forEach((el) => {
        gsap.set(el, { autoAlpha: 1 });
      });

      const matches = collectSlideMatches(prev, next);

      matches.forEach(({ from, to, fromRect, toRect }) => {
        // Hide the departure instantly so the arriving copy reads as one element.
        gsap.set(from, { autoAlpha: 0 });
        // FLIP: park the arrival over its old home, then animate it back.
        gsap.set(to, {
          autoAlpha: 1,
          transformOrigin: "top left",
          x: fromRect.left - toRect.left,
          y: fromRect.top - toRect.top,
          scale: fromRect.width / toRect.width,
        });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(prev, { autoAlpha: 0 });
          gsap.set(next, { zIndex: 2 });
          transitioning = false;
          playSlideEntrance(next);
        },
      });

      tl.to(
        prev,
        {
          autoAlpha: 0,
          duration: AUTO_SCROLL_TRANSITION_SECONDS * 0.8,
          ease: "power2.inOut",
        },
        0
      );

      matches.forEach(({ to }) => {
        tl.to(
          to,
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: AUTO_SCROLL_TRANSITION_SECONDS,
            ease: "power3.inOut",
          },
          0
        );
      });

      return true;
    };

    // Reveal only the first slide on mount
    slides.forEach((slide, i) => {
      gsap.set(slide, {
        autoAlpha: i === 0 ? 1 : 0,
        scale: 1,
        zIndex: i === 0 ? 2 : 1,
      });
    });

    presentationGoto = (sectionId: string) => {
      const index = slideIds.indexOf(sectionId);
      if (index === -1) return false;
      showSlide(index, true);
      return true;
    };

    presentationAdvance = () => {
      if (currentIndex >= slides.length - 1) return false;
      showSlide(currentIndex + 1, true);
      return true;
    };

    // ---- Swipe navigation (left = next, right = previous) ----
    const SWIPE_MIN_PX = 55;
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeLastX = 0;
    let swipeLastY = 0;
    let swiping = false;
    let swipeHandled = false;

    const onSwipeStart = (e: PointerEvent) => {
      swipeHandled = false;
      if (e.pointerType === "mouse" && e.button !== 0) {
        swiping = false;
        return;
      }
      const target = e.target as HTMLElement | null;
      // Let interactive controls and form fields handle their own gestures.
      if (
        target?.closest(
          "a,button,input,textarea,select,[data-magnetic],[data-autoscroll-bar]"
        )
      ) {
        swiping = false;
        return;
      }
      swiping = true;
      swipeStartX = swipeLastX = e.clientX;
      swipeStartY = swipeLastY = e.clientY;
    };

    // Keep tracking so the gesture still resolves when the browser sends
    // `pointercancel` (e.g. while the finger drags inside a scrollable list).
    const onSwipeMove = (e: PointerEvent) => {
      if (!swiping || swipeHandled) return;
      swipeLastX = e.clientX;
      swipeLastY = e.clientY;
    };

    const resolveSwipe = (endX: number, endY: number) => {
      if (!swiping) return;
      swiping = false;
      if (swipeHandled) return;
      const dx = endX - swipeStartX;
      const dy = endY - swipeStartY;
      // Require a decisive, mostly-horizontal drag so vertical scrolling wins.
      if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) <= Math.abs(dy)) return;
      swipeHandled = true;
      showSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1, true);
    };

    const onSwipeEnd = (e: PointerEvent) => resolveSwipe(e.clientX, e.clientY);
    const onSwipeCancel = () => resolveSwipe(swipeLastX, swipeLastY);
    // Native image/link dragging would otherwise swallow the pointerup.
    const onDragStart = (e: DragEvent) => {
      if (swiping) e.preventDefault();
    };

    stageEl.addEventListener("pointerdown", onSwipeStart, { passive: true });
    stageEl.addEventListener("pointermove", onSwipeMove, { passive: true });
    stageEl.addEventListener("pointerup", onSwipeEnd, { passive: true });
    stageEl.addEventListener("pointercancel", onSwipeCancel, { passive: true });
    stageEl.addEventListener("dragstart", onDragStart);

    return () => {
      presentationGoto = null;
      presentationAdvance = null;
      stageEl.removeEventListener("pointerdown", onSwipeStart);
      stageEl.removeEventListener("pointermove", onSwipeMove);
      stageEl.removeEventListener("pointerup", onSwipeEnd);
      stageEl.removeEventListener("pointercancel", onSwipeCancel);
      stageEl.removeEventListener("dragstart", onDragStart);
      cleanupTilt();
      cleanupMag();
    };
  }, stageEl);
}
