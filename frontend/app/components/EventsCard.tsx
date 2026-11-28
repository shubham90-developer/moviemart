"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaTicket } from "react-icons/fa6";
import ThemeBtn from "./ThemeBtn";

export interface EventItem {
  id: number;
  title: string;
  poster: string;
  date: string; // "24 Nov"
  location: string;
  sponsor: string;
  price: string; // "₹499" or "Free"
  href?: string; // detail page, defaults to /events/{id}
}

const EventsCard = ({ item }: { item: EventItem }) => {
  const router = useRouter();
  const { id, title, poster, date, price, href } = item;
  const [day, month] = date.split(" ");
  const detailHref = href ?? `/events/${id}`;

  return (
    // @container: layout adapts to the card's own width, not the screen
    <div className="@container group relative aspect-2/3 w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-[#F0983E]/50 hover:shadow-[0_18px_40px_rgba(107,45,92,0.45)]">
      {/* Card link: stretched over the whole card (a button can't live inside a link) */}

      <Link
        href={detailHref}
        aria-label={`View ${title}`}
        className="absolute inset-0 z-10"
      />

      {/* Full vertical poster, HD */}
      <Image
        src={poster}
        alt={title}
        fill
        quality={100}
        sizes="(min-width: 1024px) 400px, (min-width: 768px) 500px, 400px"
        className="object-cover object-top"
      />

      {/* Bottom gradient: taller on narrow cards so the stacked info stays readable */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black via-black/85 to-transparent @min-[170px]:h-3/5" />

      {/* Date chip: top-left */}
      <div className="absolute left-1.5 top-1.5 @min-[170px]:left-2 @min-[170px]:top-2">
        <div className="flex flex-col items-center rounded-lg bg-black/80 px-1.5 py-1 leading-none text-white shadow-lg @min-[170px]:px-2">
          <span className="text-sm font-extrabold @min-[170px]:text-lg">
            {day}
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#F0983E] @min-[170px]:text-[10px]">
            {month}
          </span>
        </div>
      </div>

      {/* Price badge: top-right */}
      <div className="absolute right-1.5 top-1.5 @min-[170px]:right-2 @min-[170px]:top-2">
        <span className="block rounded-md bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-white shadow-lg @min-[170px]:text-xs">
          {price}
        </span>
      </div>

      {/* Info on the gradient (pointer-events-none so the card link gets clicks) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 space-y-1 p-1.5 @min-[170px]:p-3">
        <h3 className="line-clamp-2 text-[11px] font-bold leading-tight text-white @min-[170px]:text-sm">
          {title}
        </h3>

        {/* Book Now at the bottom; sits above the card link, same detail page */}
        <div
          className="pointer-events-auto relative z-20 pt-0.5"
          onClick={() => router.push(detailHref)}
        >
          <ThemeBtn
            text="Book Now"
            icon={
              <FaTicket className="h-2.5 w-2.5 @min-[170px]:h-3 @min-[170px]:w-3" />
            }
            className="h-7! min-h-0! w-full min-w-0! max-w-none cursor-pointer justify-center rounded-lg border border-white/20 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-1.5 py-0 text-[7px] leading-none text-white shadow-sm hover:brightness-110 @min-[170px]:h-8! @min-[170px]:text-[10px] @min-[300px]:text-xs"
          />
        </div>
      </div>
    </div>
  );
};

export default memo(EventsCard);
