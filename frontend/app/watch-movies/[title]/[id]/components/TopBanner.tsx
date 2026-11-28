"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  HiClock,
  HiEye,
  HiLockClosed,
  HiPause,
  HiPlay,
  HiSpeakerWave,
  HiSpeakerXMark,
  HiStar,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface BannerMovie {
  title: string;
  video: string; // mp4 / webm url
  videoPoster?: string; // frame shown while the video loads
  poster: string; // movie poster image (right side)
  certificate: string; // e.g. "U/A 13+", "A", "U"
  duration: string; // e.g. "2h 30 min"
  genres: string[];
  rating: number; // out of 10
  views: number; // raw count, shown as 1.2M / 45K
  access: "premium" | "free";
  subscribeUrl: string; // where Subscribe goes (premium movies)
  watchUrl?: string; // where Watch now goes (free movies)
}

const sample: BannerMovie = {
  title: "Batware 1947",
  video: "/img/watch-movies/1.mp4",
  videoPoster: "/img/verticle-movies/e1.webp",
  poster: "/img/vertical-movies/7.avif",
  certificate: "U/A 13+",
  duration: "2h 30 min",
  genres: ["Action", "Drama"],
  rating: 8.5,
  views: 1245000,
  access: "premium",
  subscribeUrl: "/subscribe",
  watchUrl: "/watch-movies",
};

interface TopBannerProps {
  movie?: BannerMovie;
}

/* -------------------------------------------------------------------------- */
/*  Helpers (no locale APIs, so server and client output always match)        */
/* -------------------------------------------------------------------------- */

/** 1245000 -> "1.2M", 45300 -> "45.3K", 870 -> "870" */
const compact = (n: number) => {
  const trim = (v: number) => v.toFixed(1).replace(/\.0$/, "");
  if (n >= 1_000_000_000) return `${trim(n / 1_000_000_000)}B`;
  if (n >= 1_000_000) return `${trim(n / 1_000_000)}M`;
  if (n >= 1_000) return `${trim(n / 1_000)}K`;
  return String(n);
};

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

const Meta = ({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <span className="flex items-center gap-1.5 text-sm font-semibold text-white/85 md:text-base">
    <span className="text-[#F0983E]">{icon}</span>
    {children}
  </span>
);

const ControlBtn = ({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:border-[#F0983E]/70 hover:bg-linear-to-r hover:from-[#6B2D5C] hover:to-[#F0983E] md:size-11"
  >
    {children}
  </button>
);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const TopBanner = ({ movie = sample }: TopBannerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true); // autoplay needs muted

  const isPremium = movie.access === "premium";

  // Respect "reduce motion": start paused.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
    }
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section className="relative h-150 w-full overflow-hidden bg-[#0b0b10] md:h-170">
      {/* Background video */}
      <video
        ref={videoRef}
        src={movie.video}
        poster={movie.videoPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />

      {/* Readability scrims: bottom-up and left-to-right */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-[#0b0b10] via-[#0b0b10]/45 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-[#0b0b10]/85 via-[#0b0b10]/20 to-transparent"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-8xl items-end justify-between gap-6 px-4 pb-8 sm:px-6 md:pb-24 lg:pl-25">
        {/* Left bottom: movie details */}
        <div className="max-w-xl pr-14 md:pr-0">
          {/* Premium / Free */}
          {isPremium ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-white md:text-xs">
              <HiLockClosed size={13} />
              Premium
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-400/15 px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-emerald-300 ring-1 ring-emerald-400/30 md:text-xs">
              Free
            </span>
          )}

          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            {movie.title}
          </h1>

          {/* Certificate, duration, rating, views */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="rounded border border-white/40 px-1.5 py-0.5 text-xs font-bold text-white/90">
              {movie.certificate}
            </span>
            <Meta icon={<HiClock size={18} />}>{movie.duration}</Meta>
            <span className="flex items-center gap-1.5 text-sm font-bold text-[#F0983E] md:text-base">
              <HiStar size={18} />
              {movie.rating.toFixed(1)}
              <span className="font-semibold text-[#F0983E]/70">/10</span>
            </span>
            <Meta icon={<HiEye size={18} />}>{compact(movie.views)} views</Meta>
          </div>

          {/* Genres */}
          <div className="mt-3 flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-white/20 bg-white/8 px-3 py-1 text-xs font-semibold text-white/90"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Actions: Subscribe + Watch */}
          <div className="mt-5 flex w-full flex-col gap-3 sm:w-fit sm:flex-row">
            <ThemeBtn
              text="Subscribe"
              icon={<HiLockClosed />}
              url={movie.subscribeUrl}
              className="w-full min-w-0! cursor-pointer rounded-xl border border-white/15 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-6 py-3 text-white shadow-[0_8px_24px_rgba(240,152,62,0.25)] hover:brightness-110 sm:w-auto"
            />
            <ThemeBtn
              text="Watch now"
              icon={<HiPlay />}
              url={"/watch-movies-player"}
              className="w-full min-w-0! cursor-pointer rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-white backdrop-blur-md hover:border-[#F0983E]/60 hover:bg-white/15 sm:w-auto"
            />
          </div>
        </div>

        {/* Right: poster (small, top-right on mobile) */}
        <div className="absolute right-4 top-24 w-28 sm:right-6 sm:w-36 md:static md:top-auto md:w-60 md:shrink-0 lg:w-72">
          <div className="relative aspect-3/4 overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <Image
              src={movie.poster}
              alt={`${movie.title} poster`}
              fill
              priority
              sizes="(min-width: 1024px) 288px, (min-width: 768px) 240px, 144px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Video controls */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2 sm:right-6 md:bottom-6 md:flex-row">
        <ControlBtn
          label={playing ? "Pause video" : "Play video"}
          onClick={togglePlay}
        >
          {playing ? <HiPause size={20} /> : <HiPlay size={20} />}
        </ControlBtn>
        <ControlBtn
          label={muted ? "Unmute video" : "Mute video"}
          onClick={toggleMute}
        >
          {muted ? <HiSpeakerXMark size={20} /> : <HiSpeakerWave size={20} />}
        </ControlBtn>
      </div>
    </section>
  );
};

export default TopBanner;
