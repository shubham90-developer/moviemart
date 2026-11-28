"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaAnglesLeft, FaAnglesRight } from "react-icons/fa6";
import Title from "../components/Title";
import type { Movie } from "@app/types/NewOnMoviemart";

interface Top10PicksProps {
  items?: Movie[];
  onItemClick?: (item: Movie) => void;
}

const defaultItems: Movie[] = [
  {
    id: 1,
    title: "Jailer 2",
    poster: "/img/vertical-movies/11.jpg",
    hoverPoster: "/img/vertical-movies/2.avif",
    badge: "",
    year: "2026",
    rating: "U/A 13+",
    duration: "2h 32min",
    language: "Tamil",
    description:
      "Retired jailer Muthuvel Pandian returns for another high-stakes showdown.",
    genres: ["Action", "Drama", "Thriller"],
  },
  {
    id: 2,
    title: "Mardaani 3",
    poster: "/img/vertical-movies/2.jpg",
    hoverPoster: "/img/vertical-movies/v1.jpg",
    badge: "",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 10min",
    language: "Hindi",
    description:
      "Shivani Shivaji Roy is back on a new rescue mission against a ruthless crime network.",
    genres: ["Action", "Crime", "Thriller"],
  },
  {
    id: 3,
    title: "Vidaamuyarchi",
    poster: "/img/vertical-movies/3.jpg",
    hoverPoster: "/img/vertical-movies/v2.avif",
    badge: "",
    year: "2025",
    rating: "U/A 13+",
    duration: "2h 30min",
    language: "Tamil",
    description:
      "A husband's road trip turns into a desperate fight when his wife goes missing.",
    genres: ["Action", "Thriller", "Drama"],
  },
  {
    id: 4,
    title: "Mercy",
    poster: "/img/vertical-movies/4.webp",
    hoverPoster: "/img/vertical-movies/v3.webp",
    badge: "",
    year: "2026",
    rating: "U/A 13+",
    duration: "1h 40min",
    language: "Hindi",
    description:
      "A detective has 90 minutes to prove his innocence before an AI judge decides his fate.",
    genres: ["Sci-Fi", "Thriller", "Mystery"],
  },
  {
    id: 5,
    title: "Do Deewane Seher Mein",
    poster: "/img/vertical-movies/5.jpg",
    hoverPoster: "/img/vertical-movies/v4.avif",
    badge: "",
    year: "2026",
    rating: "U/A 13+",
    duration: "2h 15min",
    language: "Hindi",
    description:
      "Two dreamers find love and courage in the chaos of a big city.",
    genres: ["Romance", "Drama"],
  },
  {
    id: 6,
    title: "King",
    poster: "/img/vertical-movies/6.png",
    hoverPoster: "/img/vertical-movies/v5.avif",
    badge: "",
    year: "2026",
    rating: "A",
    duration: "2h 40min",
    language: "Hindi",
    description:
      "A battle-scarred operative returns to settle an old score in a world of crime.",
    genres: ["Action", "Thriller", "Drama"],
  },
  {
    id: 7,
    title: "Batwara 1947",
    poster: "/img/vertical-movies/7.avif",
    hoverPoster: "/img/vertical-movies/v6.avif",
    badge: "",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 45min",
    language: "Hindi",
    description:
      "A family's story of survival and loss against the backdrop of the 1947 Partition.",
    genres: ["Drama", "Historical", "Period"],
  },
  {
    id: 8,
    title: "Batwara 1947",
    poster: "/img/vertical-movies/7.avif",
    hoverPoster: "/img/vertical-movies/v6.avif",
    badge: "",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 45min",
    language: "Hindi",
    description:
      "A family's story of survival and loss against the backdrop of the 1947 Partition.",
    genres: ["Drama", "Historical", "Period"],
  },
  {
    id: 9,
    title: "Batwara 1947",
    poster: "/img/vertical-movies/7.avif",
    hoverPoster: "/img/vertical-movies/v6.avif",
    badge: "",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 45min",
    language: "Hindi",
    description:
      "A family's story of survival and loss against the backdrop of the 1947 Partition.",
    genres: ["Drama", "Historical", "Period"],
  },
  {
    id: 10,
    title: "Batwara 1947",
    poster: "/img/vertical-movies/7.avif",
    hoverPoster: "/img/vertical-movies/v6.avif",
    badge: "",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 45min",
    language: "Hindi",
    description:
      "A family's story of survival and loss against the backdrop of the 1947 Partition.",
    genres: ["Drama", "Historical", "Period"],
  },
];

const arrowClass =
  "absolute top-1/2 z-20 hidden h-12 w-9 -translate-y-1/2 cursor-pointer place-items-center bg-black/70 text-white opacity-0 transition hover:bg-black group-hover:opacity-100 disabled:pointer-events-none disabled:!opacity-0 md:grid";

const Top10Picks = ({ items = defaultItems, onItemClick }: Top10PicksProps) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows, items]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="relative isolate bg-[#556bc6] py-2 md:py-1">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#08090d] via-[#08090d]/30 to-[#08090d]" />

      <div className="mx-auto max-w-8xl px-2 pb-2 sm:pl-6 md:pb-14 md:pr-6 lg:pl-25">
        <Title
          title="Top 10 Picks"
          subtitle="Discover the latest movies and shows"
          watermark="WATCH MOVIES"
          href="/movies-list"
        />

        <div className="group relative">
          <button
            type="button"
            aria-label="Previous"
            disabled={!canPrev}
            onClick={() => scrollByPage(-1)}
            className={`${arrowClass} left-0 rounded-r-lg`}
          >
            <FaAnglesLeft size={12} />
          </button>

          <div
            ref={scrollerRef}
            onScroll={updateArrows}
            className="-my-4 flex snap-x snap-proximity overflow-x-auto overflow-y-hidden py-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, index) => (
              <div key={item.id} className="shrink-0 snap-start pr-2 md:pr-4">
                <Link
                  href={`/movie/${item.id}`}
                  draggable={false}
                  onClick={() => onItemClick?.(item)}
                  aria-label={`#${index + 1} ${item.title}`}
                  className="group/card flex cursor-pointer items-end outline-hidden"
                >
                  {/* Rank number */}
                  <span className="relative z-10 -mr-9 select-none bg-linear-to-b from-white via-white to-white/90 bg-clip-text text-[6rem] font-black leading-none text-transparent md:-mr-17 md:text-[8rem]">
                    {index + 1}
                  </span>

                  {/* Poster */}
                  <div className="relative aspect-2/3 w-28 shrink-0 overflow-hidden rounded-xl transition-transform duration-300 group-hover/card:scale-105 group-focus-visible/card:ring-2 group-focus-visible/card:ring-red-500 md:w-48">
                    <Image
                      src={item.poster}
                      alt={item.title}
                      fill
                      draggable={false}
                      sizes="(min-width: 768px) 192px, 112px"
                      className="object-cover"
                    />

                    {item.badge && (
                      <span className="absolute left-2 top-2 flex items-center gap-1.5 text-xs font-bold sm:left-3 sm:top-3 sm:text-sm">
                        <i className="size-2 rounded-full bg-red-600 sm:size-2.5" />
                        {item.badge}
                      </span>
                    )}
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next"
            disabled={!canNext}
            onClick={() => scrollByPage(1)}
            className={`${arrowClass} right-0 rounded-l-lg`}
          >
            <FaAnglesRight size={12} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Top10Picks;
