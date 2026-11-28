"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import type { VerticalCardProps } from "@app/types/NewOnMoviemart";
import { FaLock } from "react-icons/fa6";

// PREVIEW_HEIGHT is only used to keep the popup inside the viewport, so keep
// it close to the real rendered height (image h-48 = 192px + details block).
const PREVIEW_WIDTH = 400;
const PREVIEW_HEIGHT = 410;
const VIEWPORT_MARGIN = 12;
const HOVER_DELAY = 150; // ms the pointer must rest before the popup opens

const VerticalCard = ({ item, onClick }: VerticalCardProps) => {
  const [preview, setPreview] = useState<{ left: number; top: number } | null>(
    null,
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const hidePreview = useCallback(() => {
    clearTimeout(timerRef.current);
    setPreview(null);
  }, []);

  const showPreview = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    const el = e.currentTarget;
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const rect = el.getBoundingClientRect();
      const width = Math.min(
        PREVIEW_WIDTH,
        window.innerWidth - 2 * VIEWPORT_MARGIN,
      );

      setPreview({
        left: Math.max(
          VIEWPORT_MARGIN,
          Math.min(rect.left, window.innerWidth - width - VIEWPORT_MARGIN),
        ),
        top: Math.max(
          VIEWPORT_MARGIN,
          Math.min(
            rect.top - 10,
            window.innerHeight - PREVIEW_HEIGHT - VIEWPORT_MARGIN,
          ),
        ),
      });
    }, HOVER_DELAY);
  };

  // Close when the page or any scroll container (the slider row) scrolls,
  // or the window resizes, so the popup never floats at a stale position.
  useEffect(() => {
    if (!preview) return;

    window.addEventListener("scroll", hidePreview, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", hidePreview);

    return () => {
      window.removeEventListener("scroll", hidePreview, { capture: true });
      window.removeEventListener("resize", hidePreview);
    };
  }, [preview, hidePreview]);

  // Clear a pending timer if the card unmounts.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const href = item.href || `/movies-details/${item.title}/${item.id}`;

  return (
    <>
      {/* Movie Poster: fills its slide, the slider controls the width */}
      <Link
        href={href}
        draggable={false}
        onMouseEnter={showPreview}
        onFocus={showPreview}
        onMouseLeave={hidePreview}
        onBlur={hidePreview}
        onMouseDown={hidePreview}
        onClick={() => onClick?.(item)}
        aria-label={`View ${item.title}`}
        className="group relative block aspect-2/3 w-full overflow-hidden rounded-lg bg-zinc-900"
      >
        <Image
          src={item.poster}
          alt={item.title}
          fill
          quality={85}
          sizes="(max-width: 767px) 33vw, 16vw"
          draggable={false}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {item.badge && (
          <span className="absolute right-2 top-0 rounded-b-md bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-2 py-1 text-[10px] font-bold text-white">
            {item.badge}
          </span>
        )}
      </Link>

      {/* Floating Preview (desktop only) */}
      {preview &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-9999 hidden w-[min(400px,calc(100vw-24px))] overflow-hidden rounded-xl border border-white/10 bg-[#080808] shadow-2xl animate-[moviePreview_250ms_ease-out_both] md:block"
            style={preview}
          >
            <div className="relative h-48 w-full bg-zinc-900">
              <Image
                src={item.hoverPoster || item.poster}
                alt=""
                fill
                sizes="400px"
                loading="eager"
                draggable={false}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
            </div>

            <div className="space-y-2 p-4">
              <div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="flex items-center gap-2 text-xs font-semibold text-yellow-400">
                  <FaLock /> {item.subscription || "Subscribe"}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-white/60">
                <span className="rounded border border-white/30 px-1.5">
                  {item.rating || "U/A 13+"}
                </span>
                <span>{item.year || "2026"}</span>
                <span>{item.duration || "2h 30min"}</span>
                <span>{item.language || "Hindi"}</span>
              </div>

              <p className="line-clamp-4 text-sm leading-5 text-white/80">
                {item.description}
              </p>

              <p className="text-xs text-white/50">
                {item.genres?.join(" • ")}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export default memo(VerticalCard);
