import ThemeBtn from "@/app/components/ThemeBtn";
import Image from "next/image";
import React from "react";
import { FaPlay } from "react-icons/fa6";
import {
  HiCalendarDays,
  HiClock,
  HiLanguage,
  HiStar,
  HiTag,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface BannerMovie {
  title: string;
  /** Short description (clamped to 3 lines) */
  description: string;
  /** Wide image used as the full banner background */
  backdrop: string;
  /** Landscape poster shown in the card on the right */
  poster: string;
  badge: string; // e.g. "TOP 10", "Premium", "New"
  rating: number; // out of 10
  formats: string[]; // e.g. ["2D", "3D", "Atmos", "Dolby"]
  languages: string[];
  duration: string;
  categories: string[];
  releaseDate: string;
}

const sample: BannerMovie = {
  title: "Batware 1947",
  description:
    "A retired jailer is pulled back into a world he left behind when an old enemy resurfaces.",
  backdrop: "/img/vertical-movies/v6.avif",
  poster: "/img/vertical-movies/7.avif",
  badge: "TOP 10",
  rating: 8.5,
  formats: ["2D", "3D", "Atmos", "Dolby"],
  languages: ["Hindi", "Bhojpuri"],
  duration: "2h 30 min",
  categories: ["Action", "Drama"],
  releaseDate: "24 Dec 2026",
};

interface TopBannerProps {
  movie?: BannerMovie;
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
  <span className="flex items-center gap-1.5 text-sm font-semibold text-white/85 md:text-base">
    <span className="text-[#F0983E]">{icon}</span>
    {children}
  </span>
);

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-white md:text-sm">
    {children}
  </span>
);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const TopBanner = ({ movie = sample }: TopBannerProps) => {
  return (
    <section className="theme-color px-3 pt-3 sm:px-6 lg:pl-25">
      <div className="relative mx-auto flex min-h-115 max-w-8xl items-end overflow-hidden rounded-3xl border border-white/10 bg-[#12131a] md:min-h-130 md:items-center">
        {/* Background image */}
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        />
        {/* Readability scrims: left-to-right on desktop, bottom-up on mobile */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-[#0b0b10] via-[#0b0b10]/80 to-transparent md:bg-linear-to-r md:from-[#0b0b10] md:via-[#0b0b10]/80 md:to-[#0b0b10]/20"
        />
        <div
          aria-hidden
          className="absolute -right-24 -top-24 size-80 rounded-full bg-[#F0983E]/15 blur-3xl"
        />

        <div className="relative z-10 flex w-full flex-col gap-6 p-5 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-12 md:py-10">
          {/* Left: details */}
          <div className="order-2 max-w-xl md:order-1">
            <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              {movie.title}
            </h1>

            {/* Rating + formats */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 rounded-full bg-[#F0983E]/15 px-3 py-1 text-sm font-bold text-[#F0983E]">
                <HiStar size={16} />
                {movie.rating.toFixed(1)}
                <span className="font-semibold text-[#F0983E]/70">/10</span>
              </span>
              {movie.formats.map((format) => (
                <span
                  key={format}
                  className="rounded-md border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-bold text-white/90"
                >
                  {format}
                </span>
              ))}
            </div>

            {/* Duration + release date */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Meta icon={<HiClock size={18} />}>{movie.duration}</Meta>
              <Meta icon={<HiCalendarDays size={18} />}>
                {movie.releaseDate}
              </Meta>
            </div>

            {/* Language + category chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <HiLanguage size={18} className="text-[#F0983E]" />
              {movie.languages.map((l) => (
                <Chip key={l}>{l}</Chip>
              ))}
              <span className="mx-1 h-4 w-px bg-white/20" />
              <HiTag size={17} className="text-[#F0983E]" />
              {movie.categories.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>

            {/* Bottom: description + action, separated from the meta above */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="line-clamp-3 text-sm leading-relaxed text-white/70 md:text-base">
                {movie.description}
              </p>

              <div className="mt-5 flex">
                <ThemeBtn
                  text="Enquiry Now"
                  icon={<FaPlay />}
                  url="/film-trade/enquiry"
                  className="w-full min-w-0! cursor-pointer rounded-xl border border-white/15 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-6 py-3 text-white shadow-[0_8px_24px_rgba(240,152,62,0.25)] transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] sm:w-auto"
                />
              </div>
            </div>
          </div>

          {/* Right: poster only (card wraps the poster's own shape) + badge */}
          <div className="order-1 flex w-full justify-center md:order-2 md:w-auto md:shrink-0">
            <div className="relative w-fit overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              <Image
                src={movie.poster}
                alt={`${movie.title} poster`}
                width={400}
                height={600}
                sizes="(min-width: 768px) 320px, 70vw"
                className="block h-80 w-auto max-w-full sm:h-95 md:h-110 lg:h-120"
                priority
              />

              {/* Badge */}
              <span className="absolute left-3 top-3 rounded-md bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-white shadow-lg md:text-xs">
                {movie.badge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopBanner;
