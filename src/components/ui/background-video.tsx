"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function BackgroundVideo({
  src,
  poster,
  aboveFold = false,
}: {
  src: string;
  poster: string;
  aboveFold?: boolean;
}) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(container, { amount: 0.15 });
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [preference, setPreference] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const shouldPlay = preference ?? reduced === false;

  useEffect(() => {
    if (inView && shouldPlay) setLoaded(true);
  }, [inView, shouldPlay]);

  useEffect(() => {
    const element = video.current;
    if (!element || !loaded) return;
    if (inView && shouldPlay) {
      void element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
    }
  }, [inView, loaded, shouldPlay]);

  return (
    <div ref={container} className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading={aboveFold ? "eager" : "lazy"}
        fetchPriority={aboveFold ? "high" : undefined}
      />
      {loaded && !failed && (
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {!failed && (
        <button
          type="button"
          onClick={() => {
            if (playing) {
              setPreference(false);
            } else {
              setPreference(true);
              void video.current?.play().catch(() => setPlaying(false));
            }
          }}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="video-control focus-ring"
        >
          {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
        </button>
      )}
    </div>
  );
}
