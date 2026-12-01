import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play } from "lucide-react";
import { WEDDING_MUSIC_PLAY_EVENT, weddingSong } from "@/lib/wedding";

type YTPlayerInstance = {
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function MusicPlayer() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const readyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !hostRef.current || !window.YT?.Player || playerRef.current) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: weddingSong.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: weddingSong.youtubeId,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            readyRef.current = true;
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              playerRef.current?.playVideo();
            }
          },
          onStateChange: (event) => {
            if (!window.YT?.PlayerState) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setPlaying(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setPlaying(false);
            }
          },
          onError: () => {
            setErrored(true);
            setPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    }

    const onPlayRequest = () => {
      if (readyRef.current && playerRef.current) {
        playerRef.current.playVideo();
      } else {
        pendingPlayRef.current = true;
      }
    };

    window.addEventListener(WEDDING_MUSIC_PLAY_EVENT, onPlayRequest);

    return () => {
      cancelled = true;
      window.removeEventListener(WEDDING_MUSIC_PLAY_EVENT, onPlayRequest);
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, []);

  function togglePlay() {
    if (errored) {
      window.open(weddingSong.youtubeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (!readyRef.current || !playerRef.current) {
      pendingPlayRef.current = !pendingPlayRef.current;
      return;
    }
    if (playing) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
      >
        <div ref={hostRef} />
      </div>

      <div className="fixed bottom-4 right-4 z-50">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${weddingSong.title}` : `Play ${weddingSong.title}`}
          className="card-soft press flex max-w-[260px] items-center gap-2.5 rounded-full bg-background/90 px-4 py-2.5 text-left shadow-lg backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            {playing ? (
              <Pause className="h-3.5 w-3.5" />
            ) : errored ? (
              <Music className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
            )}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-medium leading-tight text-foreground">
              {weddingSong.title}
            </span>
            <span className="block truncate text-[0.72rem] text-muted-foreground">
              {playing ? "Now playing" : weddingSong.artist}
            </span>
          </span>
        </button>
      </div>
    </>
  );
}
