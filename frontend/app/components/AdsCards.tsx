"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { HiArrowUpRight, HiChevronLeft, HiChevronRight } from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface AdItem {
  id: string | number;
  title: string;
  subtitle?: string;
  image?: string; // wide banner image; gradient shown if missing
  url: string;
  cta?: string; // button text
  sponsor?: string; // advertiser name
}

const sampleAds: AdItem[] = [
  {
    id: 1,
    title: "Stream the big releases first",
    subtitle: "Get premium access to new movies and web series.",
    image: "/img/ads/a3.png",
    url: "https://example.com/premium",
    cta: "Get premium",
    sponsor: "Marflix",
  },
  {
    id: 2,
    title: "Book tickets for this weekend",
    subtitle: "Pick your seats at a theatre near you.",
    image: "/img/ads/a11.jpg",
    url: "https://example.com/tickets",
    cta: "Book now",
    sponsor: "CineBook",
  },
  {
    id: 3,
    title: "Film trade enquiries open",
    subtitle: "Distributors and buyers, send your enquiry today.",
    image: "/img/ads/a12.jpg",
    url: "https://example.com/film-trade",
    cta: "Enquire now",
    sponsor: "Film Trade",
  },
  {
    id: 4,
    title: "New web series every Friday",
    subtitle: "Binge the latest originals as soon as they drop.",
    image: "/img/ads/a3.png",
    url: "https://example.com/series",
    cta: "Watch now",
    sponsor: "Marflix",
  },
  {
    id: 5,
    title: "Short videos, full entertainment",
    subtitle: "Quick watches for every mood, free to stream.",
    image: "/img/ads/a11.jpg",
    url: "https://example.com/shorts",
    cta: "Explore",
    sponsor: "Marflix",
  },
];

interface AdsCardsProps {
  ads?: AdItem[];
}

/* -------------------------------------------------------------------------- */
/*  Single ad: transparent, image + badge only                                */
/* -------------------------------------------------------------------------- */

// Slide widths: 1 per view on mobile, 2 on tablet, 3 on desktop (gap = 1rem).
const SLIDE_WIDTH =
  "w-full md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]";

const AdCard = ({ ad }: { ad: AdItem }) => {
  const [failed, setFailed] = useState(false);
  const showImage = ad.image && !failed;

  return (
    <a
      href={ad.url}
      target="_blank"
      rel="sponsored noopener noreferrer"
      draggable={false}
      className={`group relative block aspect-2/1 shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#12131a] shadow-[0_16px_40px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:border-[#F0983E]/50 ${SLIDE_WIDTH}`}
    >
      {/* Banner image, or a brand gradient when there is none */}
      {showImage ? (
        <Image
          src={ad.image as string}
          alt={ad.title}
          fill
          draggable={false}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-br from-[#6B2D5C] via-[#2a1626] to-[#F0983E]/60"
        />
      )}

      {/* Readability scrim */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent"
      />

      {/* Sponsored label */}
      <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 text-[10px] font-semibold text-white/80 backdrop-blur-sm">
        Ad{ad.sponsor ? ` · ${ad.sponsor}` : ""}
      </span>

      {/* Text + CTA */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
        <div className="min-w-0">
          <h3 className="line-clamp-1 text-base font-bold text-white md:text-lg">
            {ad.title}
          </h3>
          {ad.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-xs text-white/70 md:text-sm">
              {ad.subtitle}
            </p>
          )}
        </div>

        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3.5 py-2 text-xs font-bold text-white md:text-sm">
          {ad.cta ?? "Learn more"}
          <HiArrowUpRight size={14} />
        </span>
      </div>
    </a>
  );
};

/* -------------------------------------------------------------------------- */
/*  Arrow button                                                              */
/* -------------------------------------------------------------------------- */

const Arrow = ({
  dir,
  onClick,
}: {
  dir: "prev" | "next";
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={dir === "prev" ? "Previous ads" : "Next ads"}
    className={`absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/60 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-linear-to-r hover:from-[#6B2D5C] hover:to-[#F0983E] md:grid ${
      dir === "prev" ? "left-2" : "right-2"
    }`}
  >
    {dir === "prev" ? (
      <HiChevronLeft size={22} />
    ) : (
      <HiChevronRight size={22} />
    )}
  </button>
);

/* -------------------------------------------------------------------------- */
/*  Slider: 3 per view desktop, 2 tablet, 1 mobile                            */
/* -------------------------------------------------------------------------- */

const AdsCards = ({ ads = sampleAds }: AdsCardsProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [active, setActive] = useState(0);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    setActive(Math.round(el.scrollLeft / step));
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sync, ads.length]);

  const scrollByItems = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 16), behavior: "smooth" });
  };

  const goTo = (index: number) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollTo({ left: index * (first.offsetWidth + 16), behavior: "smooth" });
  };

  if (ads.length === 0) return null;

  return (
    <section
      aria-label="Sponsored"
      className="theme-color px-3 pt-20 lg:pt-1 sm:px-6 lg:pl-25"
    >
      <div className="relative mx-auto max-w-8xl">
        {canPrev && <Arrow dir="prev" onClick={() => scrollByItems(-1)} />}
        {canNext && <Arrow dir="next" onClick={() => scrollByItems(1)} />}

        <div
          ref={trackRef}
          onScroll={sync}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {ads.map((ad) => (
            <AdCard key={ad.id} ad={ad} />
          ))}
        </div>

        {/* Dots: mobile only (1 ad per view, so one dot = one ad) */}
        {ads.length > 1 && (
          <div className="mt-4 flex justify-center gap-2 md:hidden">
            {ads.map((ad, i) => (
              <button
                key={ad.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ad ${i + 1}`}
                aria-current={i === active}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-6 bg-linear-to-r from-[#6B2D5C] to-[#F0983E]"
                    : "w-1.5 bg-white/25"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdsCards;
