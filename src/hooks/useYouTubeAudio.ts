import { useCallback, useEffect, useRef, useState } from "react";

/** Element id of the container the hidden YouTube player is mounted into. */
export const YOUTUBE_PLAYER_ELEMENT_ID = "yt-background-player";

const YOUTUBE_API_SRC = "https://www.youtube.com/iframe_api";

interface YTPlayerLike {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTPlayerEvent {
  target: YTPlayerLike;
  data?: number;
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
      };
    }
  ) => YTPlayerLike;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/**
 * Pull the 11-character video id out of the usual YouTube URL shapes
 * (watch, youtu.be, embed, shorts) or accept a bare id.
 */
export function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /youtube\.com\/watch\?(?:[^#]*&)?v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return /^[\w-]{11}$/.test(url) ? url : null;
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();

  if (!apiPromise) {
    apiPromise = new Promise<void>((resolve) => {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        resolve();
      };

      if (!document.querySelector(`script[src="${YOUTUBE_API_SRC}"]`)) {
        const script = document.createElement("script");
        script.src = YOUTUBE_API_SRC;
        script.async = true;
        document.head.appendChild(script);
      }
    });
  }

  return apiPromise;
}

/**
 * Controls background music from a YouTube video through a hidden player.
 * Playback is kicked off as early as possible (the cover screen). When the browser
 * refuses the gesture-less autoplay, the first interaction anywhere retries it.
 * `startSeconds` is the point the track opens and loops back to.
 */
export function useYouTubeAudio(videoId: string | null, startSeconds = 0) {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<YTPlayerLike | null>(null);
  const readyRef = useRef(false);
  const pendingRef = useRef<"play" | null>(null);
  const playingRef = useRef(false);

  useEffect(() => {
    if (!videoId) return;
    let disposed = false;

    // Queue playback before the player even exists so `onReady` starts the track.
    pendingRef.current = "play";

    const retryOnInteraction = () => {
      if (playingRef.current) return;
      pendingRef.current = "play";
      if (readyRef.current) playerRef.current?.playVideo();
    };

    const interactionEvents: (keyof WindowEventMap)[] = [
      "pointerdown",
      "touchstart",
      "keydown",
      "wheel",
    ];
    interactionEvents.forEach((eventName) =>
      window.addEventListener(eventName, retryOnInteraction, { passive: true })
    );

    const createPlayer = () => {
      if (disposed || playerRef.current || !window.YT?.Player) return;
      if (!document.getElementById(YOUTUBE_PLAYER_ELEMENT_ID)) return;

      playerRef.current = new window.YT.Player(YOUTUBE_PLAYER_ELEMENT_ID, {
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          start: startSeconds,
          playsinline: 1,
          modestbranding: 1,
        },
        events: {
          onReady: (event) => {
            readyRef.current = true;
            event.target.setVolume(45);
            if (startSeconds > 0) event.target.seekTo(startSeconds, true);
            if (pendingRef.current === "play") event.target.playVideo();
            pendingRef.current = null;
          },
          onStateChange: (event) => {
            const yt = window.YT;
            if (!yt) return;
            if (event.data === yt.PlayerState.PLAYING) {
              playingRef.current = true;
              setIsPlaying(true);
            } else if (event.data === yt.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === yt.PlayerState.ENDED) {
              // Loop the track back to the configured intro point.
              event.target.seekTo(startSeconds, true);
              event.target.playVideo();
            }
          },
        },
      });
    };

    loadYouTubeApi().then(createPlayer);

    return () => {
      disposed = true;
      readyRef.current = false;
      playingRef.current = false;
      pendingRef.current = null;
      interactionEvents.forEach((eventName) =>
        window.removeEventListener(eventName, retryOnInteraction)
      );
      playerRef.current?.destroy();
      playerRef.current = null;
      setIsPlaying(false);
    };
  }, [videoId, startSeconds]);

  const play = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) {
      // Player still booting — remember the intent and start on `onReady`.
      pendingRef.current = "play";
      return;
    }
    player.playVideo();
  }, []);

  const pause = useCallback(() => {
    pendingRef.current = null;
    if (!playerRef.current || !readyRef.current) return;
    playerRef.current.pauseVideo();
  }, []);

  return { isPlaying, play, pause };
}
