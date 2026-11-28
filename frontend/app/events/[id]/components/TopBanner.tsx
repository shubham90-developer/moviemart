"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  HiCalendarDays,
  HiClock,
  HiMapPin,
  HiPause,
  HiPlay,
  HiSpeakerWave,
  HiSpeakerXMark,
  HiTicket,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface BannerEvent {
  title: string;
  video: string; // mp4 / webm url
  videoPoster?: string; // frame shown while the video loads
  poster: string; // event poster image (right side)
  badge?: string; // e.g. "Live", "Featured"
  category: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price?: string; // e.g. "From ₹499"
  ctaText?: string;
  ctaUrl: string;
}

const sample: BannerEvent = {
  title: "Mumbai Music Fest 2026",
  video: "/img/events/1.mp4",
  videoPoster: "/img/events/e1.webp",
  poster: "/img/events/e1.webp",
  badge: "Featured",
  category: "Live Concert",
  date: "24 Dec 2026",
  time: "7:00 PM onwards",
  venue: "Jio World Garden",
  city: "Mumbai",
  price: "From ₹499",
  ctaText: "Book tickets",
  ctaUrl: "events/mumbai-music-fest-2026",
};

interface TopBannerProps {
  event?: BannerEvent;
}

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
  <span className="flex items-center gap-2 text-sm font-semibold text-white/85 md:text-base">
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

const TopBanner = ({ event = sample }: TopBannerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true); // autoplay needs muted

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
        src={event.video}
        poster={event.videoPoster}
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
        {/* Left bottom: event details */}
        <div className="max-w-xl pr-14 md:pr-0">
          <div className="flex flex-wrap items-center gap-2">
            {event.badge && (
              <span className="rounded-md bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-white md:text-xs">
                {event.badge}
              </span>
            )}
            <span className="rounded-full border border-white/20 bg-white/8 px-3 py-1 text-xs font-semibold text-white/90">
              {event.category}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            {event.title}
          </h1>

          <div className="mt-4 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Meta icon={<HiCalendarDays size={18} />}>{event.date}</Meta>
              <Meta icon={<HiClock size={18} />}>{event.time}</Meta>
            </div>
            <Meta icon={<HiMapPin size={18} />}>
              {event.venue}, {event.city}
            </Meta>
            {event.price && (
              <Meta icon={<HiTicket size={18} />}>{event.price}</Meta>
            )}
          </div>

          <div className="mt-5 w-full sm:w-fit">
            <ThemeBtn
              text={event.ctaText ?? "Book tickets"}
              icon={<HiTicket />}
              url={"/events/book-ticket"}
              className="w-full min-w-0! cursor-pointer rounded-xl border border-white/15 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-6 py-3 text-white shadow-[0_8px_24px_rgba(240,152,62,0.25)] hover:brightness-110 sm:w-auto"
            />
          </div>
        </div>

        {/* Right: poster (small, top-right on mobile) */}
        <div className="absolute right-4 top-24 w-28 sm:right-6 sm:w-36 md:static md:top-auto md:w-60 md:shrink-0 lg:w-72">
          <div className="relative aspect-3/4 overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <Image
              src={event.poster}
              alt={`${event.title} poster`}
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
