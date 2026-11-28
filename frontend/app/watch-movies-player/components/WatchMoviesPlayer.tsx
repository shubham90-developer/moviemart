"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaArrowLeft,
  FaCompress,
  FaExpand,
  FaPause,
  FaPlay,
  FaVolumeHigh,
  FaVolumeXmark,
} from "react-icons/fa6";

interface WatchMoviesPlayerProps {
  src?: string;
  title?: string;
}

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const WatchMoviesPlayer = ({
  // Demo video: replace with your own.
  src = "/img/watch-movies/1.mp4",
  title = "Jailer 2",
}: WatchMoviesPlayerProps) => {
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [show, setShow] = useState(true);

  // Show controls, hide them after 3s of no movement while playing.
  const wake = () => {
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!videoRef.current?.paused) setShow(false);
    }, 3000);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else boxRef.current?.requestFullscreen?.().catch(() => {});
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === "Escape" && !document.fullscreenElement) router.back();
      wake();
    };
    const onFs = () => setIsFs(!!document.fullscreenElement);

    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fade = `transition-opacity duration-300 ${
    show ? "opacity-100" : "pointer-events-none opacity-0"
  }`;

  return (
    <div
      ref={boxRef}
      onMouseMove={wake}
      onTouchStart={wake}
      className={`fixed inset-0 z-9999 bg-black ${
        playing && !show ? "cursor-none" : ""
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        playsInline
        onClick={togglePlay}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => {
          setPlaying(false);
          setShow(true);
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        className="h-full w-full object-contain"
      />

      {/* Top: back button */}
      <div
        className={`absolute inset-x-0 top-0 flex items-center gap-3 bg-linear-to-b from-black/80 to-transparent p-4 pb-10 ${fade}`}
      >
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Back"
          className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25"
        >
          <FaArrowLeft size={16} />
        </button>
        <h1 className="truncate text-lg font-bold text-white">{title}</h1>
      </div>

      {/* Bottom: controls */}
      <div
        className={`absolute inset-x-0 bottom-0 space-y-2 bg-linear-to-t from-black/90 to-transparent p-4 pt-12 ${fade}`}
      >
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={time}
          onChange={(e) => {
            const t = Number(e.target.value);
            if (videoRef.current) videoRef.current.currentTime = t;
            setTime(t);
          }}
          aria-label="Seek"
          className="h-1 w-full cursor-pointer accent-red-600"
        />

        <div className="flex items-center gap-5 text-white">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <FaPause size={20} /> : <FaPlay size={20} />}
          </button>

          <button
            type="button"
            onClick={() => {
              const v = videoRef.current;
              if (!v) return;
              v.muted = !v.muted;
              setMuted(v.muted);
            }}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <FaVolumeXmark size={20} /> : <FaVolumeHigh size={20} />}
          </button>

          <span className="text-sm tabular-nums text-white/80">
            {fmt(time)} / {fmt(duration)}
          </span>

          <button
            type="button"
            onClick={toggleFs}
            aria-label={isFs ? "Exit full screen" : "Full screen"}
            className="ml-auto"
          >
            {isFs ? <FaCompress size={20} /> : <FaExpand size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WatchMoviesPlayer;
