/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
// @ts-ignore
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { FaAnglesLeft, FaAnglesRight } from "react-icons/fa6";
import Title from "../components/Title";

const languages = [
  { id: 1, img: "/img/popular-geners/1.webp" },
  { id: 2, img: "/img/popular-geners/2.webp" },
  { id: 3, img: "/img/popular-geners/3.webp" },
  { id: 4, img: "/img/popular-geners/4.webp" },
  { id: 5, img: "/img/popular-geners/5.avif" },
  { id: 6, img: "/img/popular-geners/6.webp" },
  { id: 7, img: "/img/popular-geners/7.webp" },
  { id: 8, img: "/img/popular-geners/8.webp" },
  { id: 9, img: "/img/popular-geners/9.avif" },
  { id: 10, img: "/img/popular-geners/10.webp" },
  { id: 11, img: "/img/popular-geners/11.webp" },
  { id: 12, img: "/img/popular-geners/12.webp" },
  { id: 13, img: "/img/popular-geners/13.avif" },
];

interface ArrowProps {
  dir: "prev" | "next";
  className?: string; // injected by slick; contains "slick-disabled" at the ends
  onClick?: () => void; // injected by slick
}

const Arrow = ({ dir, className = "", onClick }: ArrowProps) => {
  const isPrev = dir === "prev";
  const disabled = className.includes("slick-disabled");

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrev ? "Previous languages" : "Next languages"}
      className={`absolute top-1/2 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1b1b25]/90 text-white opacity-0 shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover: bg-linear-to-r from-[#6B2D5C] to-[#F0983E] group-hover:opacity-100 ${
        isPrev ? "-left-3" : "-right-2"
      } ${disabled ? "hidden!" : ""}`}
    >
      {isPrev ? <FaAnglesLeft size={13} /> : <FaAnglesRight size={13} />}
    </button>
  );
};

// Cards per view for a given slider width (px).
// mobile 2 | tablet 3 | small laptop 5 | desktop 7
const getCols = (width: number) =>
  width < 640 ? 2 : width < 1024 ? 3 : width < 1280 ? 5 : 7;

const PopularLanguages = () => {
  const boxRef = useRef<HTMLDivElement>(null);
  // Initial value matches desktop so there's no layout jump on first render.
  const [cols, setCols] = useState(7);
  const mobile = cols === 2;

  // Decide the layout from the slider's own width, so it works in any frame.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const observer = new ResizeObserver(([entry]) =>
      setCols(getCols(entry.contentRect.width)),
    );
    observer.observe(box);

    return () => observer.disconnect();
  }, []);

  const settings = {
    dots: false,
    infinite: false,
    speed: 600,
    cssEase: "cubic-bezier(0.22, 1, 0.36, 1)",
    slidesToShow: cols,
    slidesToScroll: cols - 1,
    swipeToSlide: true,
    arrows: !mobile,
    prevArrow: <Arrow dir="prev" />,
    nextArrow: <Arrow dir="next" />,
  };

  // Same gap everywhere: each slide pads its right side, and the slider is
  // pulled back by the same amount so the last card meets the edge.
  const gap = mobile ? "pr-2" : "pr-3";
  const pull = mobile ? "-mr-2" : "-mr-3";

  return (
    <section className="theme-color py-2  md:py-1">
      <div className="mx-auto max-w-8xl px-2 pb-2 sm:pl-6  md:pb-14 md:pr-6 lg:pl-25">
        <Title
          title="Popular Languages"
          subtitle="Watch in the language you love"
          watermark="LANGUAGES"
        />

        <div ref={boxRef} className="group relative">
          <div className={pull}>
            <Slider {...settings}>
              {languages.map(({ id, img }) => (
                <div key={id} className={`py-1 ${gap}`}>
                  {/* Outer shell: clips the spinning gradient into a 1.5px "snake" border */}
                  <Link
                    href={`/movies-list?language=${id}`}
                    draggable={false}
                    aria-label={`Language ${id}`}
                    className="group/card relative block overflow-hidden rounded-xl bg-white/7 p-[1.5px] outline-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(168,85,247,0.25)] focus-visible:ring-2 focus-visible:ring-fuchsia-500"
                  >
                    {/* Spinning gradient, visible only on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2 animate-spin bg-[conic-gradient(from_0deg,transparent_0_65%,#8b5cf6_82%,#d946ef_100%)] opacity-0 transition-opacity duration-300 [animation-duration:2.5s] group-hover/card:opacity-100"
                    />

                    {/* Image only */}
                    <div className="relative aspect-video overflow-hidden rounded-[calc(0.75rem-1.5px)] bg-[#12131a]">
                      <Image
                        src={img}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 14vw, (min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                        draggable={false}
                        className="object-cover"
                      />
                    </div>
                  </Link>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularLanguages;
