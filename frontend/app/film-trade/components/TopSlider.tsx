"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import { Banner } from "@/app/types/homeBanner";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaPlay, FaPlus } from "react-icons/fa";

const banners: Banner[] = [
  {
    id: 1,
    title: "",
    movieNameImg: "/img/home-banner/names/1.webp",
    image: "/img/home-banner/4.jpg",
    thumb: "/img/home-banner/4.jpg",
    meta: ["2026", "U/A 13+", "2h 32m", "Hindi"],
    description:
      "A new bride will stop at nothing to win over her husband's family. When her past resurfaces, she becomes the ultimate protector to save them.",
    tags: ["Action", "Family", "Tough Girls", "Suspense"],
  },
  {
    id: 2,
    title: "",
    movieNameImg: "/img/home-banner/names/2.webp",
    image: "/img/home-banner/6.jpg",
    thumb: "/img/home-banner/6.jpg",
    meta: ["2026", "U/A 13+", "2h 32m", "Hindi"],
    description:
      "A new bride will stop at nothing to win over her husband's family. When her past resurfaces, she becomes the ultimate protector to save them.",
    tags: ["Action", "Family", "Tough Girls", "Suspense"],
  },
  {
    id: 3,
    title: "",
    movieNameImg: "/img/home-banner/names/3.webp",
    image: "/img/home-banner/3.webp",
    thumb: "/img/home-banner/3.webp",
    meta: ["2026", "U/A 13+", "2h 32m", "Hindi"],
    description:
      "A new bride will stop at nothing to win over her husband's family. When her past resurfaces, she becomes the ultimate protector to save them.",
    tags: ["Action", "Family", "Tough Girls", "Suspense"],
  },
];

const AUTOPLAY_MS = 6000;
const VISIBLE_THUMBS = 5; // thumbnails shown at once
const GAP = "0.5rem"; // gap between thumbnails (gap-2)

const TopSlider = () => {
  const [active, setActive] = useState(0);
  const total = banners.length;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  // Thumbnail strip stays still for the first 5, then scrolls 1 step per slide
  const offset = Math.max(
    0,
    Math.min(active - (VISIBLE_THUMBS - 1), total - VISIBLE_THUMBS),
  );

  // autoplay – restarts whenever the active slide changes
  // autoplay – restarts whenever the active slide changes
  useEffect(() => {
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % total),
      AUTOPLAY_MS,
    );
    return () => clearTimeout(timer);
  }, [active, total]);

  return (
    <section className="relative h-screen min-h-225 theme-color text-white">
      {/* Background images (cross-fade) */}
      {banners.map((b, i) => (
        <Image
          key={b.id}
          src={b.image}
          alt=""
          fill
          sizes="100vw"
          quality={100}
          priority={i === 0}
          loading="eager"
          className={`object-cover object-center transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-[#08090d] via-[#08090d]/60 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-[#08090d] via-transparent to-[#08090d]/20" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-8xl flex-col justify-end gap-8 px-5 pb-2 sm:pl-5 md:flex-row md:items-end md:justify-between  md:pb-14 md:pr-8 lg:pl-25">
        {/* Slide info (stacked in one grid cell, cross-fade) */}
        <div className="grid max-w-xl">
          {banners.map((b, i) => (
            <div
              key={b.id}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 transition-all duration-700 ${
                i === active
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              {b.movieNameImg ? (
                <Image
                  src={b.movieNameImg}
                  alt={b.title || "Movie banner"}
                  width={600}
                  height={300}
                  priority
                  unoptimized
                  className="h-auto max-h-50 w-auto max-w-full object-contain object-left"
                />
              ) : (
                <h1 className="text-4xl font-extrabold uppercase leading-tight text-yellow-400 sm:text-5xl lg:text-6xl">
                  {b.title}
                </h1>
              )}

              <p className="mt-4 text-sm font-medium text-white/80">
                {b.meta.join("  •  ")}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">
                {b.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-white/80">
                {b.tags.map((tag, index) => (
                  <span key={index} className="whitespace-nowrap">
                    {tag}
                    {index !== b.tags.length - 1 && (
                      <span className="ml-3 text-blue-400/70">|</span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <ThemeBtn
                  text="Watch Now"
                  icon={<FaPlay className="h-3.5 w-3.5" />}
                  className="max-w-xl min-w-0! rounded-xl cursor-pointer border border-blue-400/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(0,100,255,0.2)] hover:from-blue-500 hover:to-cyan-400"
                />
                <div className="group relative">
                  <button
                    type="button"
                    aria-label="Add to watchlist"
                    className="flex h-12 cursor-pointer w-12 items-center justify-center rounded-lg bg-white/15 backdrop-blur-md transition-all duration-300 hover:bg-white/30"
                  >
                    <FaPlus className="text-lg" />
                  </button>

                  <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-x-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-black px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                    Add to Watchlist
                    <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-black" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider controls: arrows + thumbnails (bottom right) */}
        <div className="flex items-center gap-2 [--w:2.5rem] sm:[--w:4rem] lg:[--w:6rem]">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-9 w-9 cursor-pointer shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition hover:bg-linear-to-r from-[#6B2D5C] to-[#F0983E]"
          >
            <FaChevronLeft className="h-3.5 w-3.5" />
          </button>

          {/* Window showing 5 thumbnails */}
          <div
            className="overflow-hidden p-1"
            style={{
              width: `calc(${VISIBLE_THUMBS} * var(--w) + ${VISIBLE_THUMBS - 1} * ${GAP} + 0.5rem)`,
            }}
          >
            <div
              className="flex gap-2 transition-transform duration-500"
              style={{
                transform: `translateX(calc(${-offset} * (var(--w) + ${GAP})))`,
              }}
            >
              {banners.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === active}
                  className={`aspect-video w-(--w) shrink-0 overflow-hidden rounded-md border-2 transition ${
                    i === active
                      ? "scale-105 border-white opacity-100"
                      : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={b.thumb}
                    alt={b.title || `Slide ${i + 1}`}
                    loading="lazy"
                    width={500}
                    height={500}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-9 cursor-pointer w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition hover:bg-linear-to-r from-[#6B2D5C] to-[#F0983E]"
          >
            <FaChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopSlider;
