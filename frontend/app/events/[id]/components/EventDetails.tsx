"use client";

import Image from "next/image";
import React, { useId, useState } from "react";
import {
  HiArrowTopRightOnSquare,
  HiCheck,
  HiMapPin,
  HiPlus,
  HiShare,
  HiTicket,
  HiUser,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

interface Person {
  name: string;
  role?: string;
  image?: string; // optional: falls back to an avatar
}

interface Sponsor {
  name: string;
  logo?: string; // optional: falls back to the first letter
  url?: string;
}

export interface EventDetailsData {
  title: string;
  venue: {
    name: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  ticketPrice: number; // in rupees
  totalSeats: number;
  availableSeats: number;
  sponsors: Sponsor[];
  performers: Person[];
  organizers: Person[];
}

const sample: EventDetailsData = {
  title: "Mumbai Music Fest 2026",
  venue: {
    name: "Mumbai",
    address:
      "F 9, Dream Mall, LBS Marg, Bhandup Railway Station, Bhandup West, Mumbai-400078, Maharashtra, India",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400010",
  },
  ticketPrice: 100,
  totalSeats: 100,
  availableSeats: 96,
  sponsors: [
    { name: "Marflix", logo: "/img/sponsors/s1.png" },
    { name: "CineBook", logo: "/img/sponsors/s2.png" },
    { name: "Sunrise Films" },
  ],
  performers: [
    {
      name: "Aarav Sharma",
      role: "Singer",
      image: "/img/events/s1.webp",
    },
    { name: "Meera Kapoor", role: "Singer", image: "/img/events/s2.jpg" },
    { name: "Vikram Singh", role: "DJ", image: "/img/events/s3.jpeg" },
    { name: "Neha Verma", role: "Dancer" },
  ],
  organizers: [
    { name: "Marflix Pictures Pvt. Ltd.", role: "Presenter" },
    { name: "Anil Mehta", role: "Event Manager" },
  ],
};

interface EventDetailsProps {
  event?: EventDetailsData;
}

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-5 text-xl font-bold tracking-tight text-white md:text-2xl">
    {children}
  </h2>
);

// Decorative concentric rings, coloured through `currentColor`.
const Rings = ({ className = "" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 200 200"
    fill="none"
    stroke="currentColor"
    className={`pointer-events-none absolute ${className}`}
  >
    {[20, 40, 60, 80, 98].map((r) => (
      <circle
        key={r}
        cx="100"
        cy="100"
        r={r}
        vectorEffect="non-scaling-stroke"
      />
    ))}
  </svg>
);

/** Round photo with gradient ring; person icon if there is no photo. */
const Avatar = ({ person, size }: { person: Person; size: number }) => {
  const [failed, setFailed] = useState(false);
  const showImage = person.image && !failed;

  return (
    <span
      className="inline-flex shrink-0 rounded-full bg-linear-to-br from-[#6B2D5C] to-[#F0983E] p-0.5"
      style={{ width: size, height: size }}
    >
      <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-[#1a1b24]">
        {showImage ? (
          <Image
            src={person.image as string}
            alt={person.name}
            fill
            sizes={`${size}px`}
            className="object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <HiUser
            aria-label={`${person.name} (no photo)`}
            size={size * 0.55}
            className="mt-[12%] text-white/45"
          />
        )}
      </span>
    </span>
  );
};

/** Tall portrait card for performers. */
const PortraitCard = ({ person }: { person: Person }) => {
  const [failed, setFailed] = useState(false);
  const showImage = person.image && !failed;

  return (
    <li className="group relative aspect-3/4 w-36 shrink-0 snap-start overflow-hidden rounded-3xl bg-[#1a1b24] md:w-44">
      {showImage ? (
        <Image
          src={person.image as string}
          alt={person.name}
          fill
          sizes="176px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#6B2D5C]/50 via-[#1a1b24] to-[#F0983E]/25">
          <HiUser
            aria-label={`${person.name} (no photo)`}
            className="mt-6 size-20 text-white/30"
          />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/50 to-transparent px-3 pb-3 pt-10">
        <p className="line-clamp-1 text-sm font-bold text-white">
          {person.name}
        </p>
        {person.role && <p className="text-xs text-white/60">{person.role}</p>}
      </div>
    </li>
  );
};

const SponsorTile = ({ sponsor }: { sponsor: Sponsor }) => {
  const [failed, setFailed] = useState(false);
  const showLogo = sponsor.logo && !failed;

  const inner = (
    <>
      <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/8">
        {showLogo ? (
          <Image
            src={sponsor.logo as string}
            alt=""
            fill
            sizes="44px"
            className="object-contain p-1.5"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="text-lg font-bold text-[#F0983E]">
            {sponsor.name.charAt(0)}
          </span>
        )}
      </span>
      <span className="truncate text-sm font-semibold text-white">
        {sponsor.name}
      </span>
    </>
  );

  const cls =
    "flex items-center gap-3 rounded-2xl bg-white/5 p-2.5 pr-5 ring-1 ring-white/10 transition duration-300 hover:bg-white/8 hover:ring-[#F0983E]/50";

  return (
    <li>
      {sponsor.url ? (
        <a
          href={sponsor.url}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className={cls}
        >
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
};

/** Circular progress ring for seat availability. */
const SeatRing = ({ percent }: { percent: number }) => {
  const id = useId();
  const r = 42;
  const c = 2 * Math.PI * r;

  return (
    <div className="relative size-28 shrink-0">
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6B2D5C" />
            <stop offset="100%" stopColor="#F0983E" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="9"
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * percent) / 100}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-xl font-extrabold leading-none text-white">
            {percent}%
          </p>
          <p className="mt-1 text-[10px] text-white/50">available</p>
        </div>
      </div>
    </div>
  );
};

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 ring-1 ring-white/10">
    {children}
  </span>
);

const ActionBtn = ({
  label,
  ariaLabel,
  icon,
  active = false,
  onClick,
}: {
  label: string;
  ariaLabel: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    aria-label={ariaLabel}
    className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 md:text-sm ${
      active
        ? "bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-white"
        : "text-white/75 hover:bg-white/10 hover:text-white"
    }`}
  >
    {icon}
    {label}
  </button>
);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const EventDetails = ({ event = sample }: EventDetailsProps) => {
  const [inWatchlist, setInWatchlist] = useState(false);
  const [shared, setShared] = useState(false);

  const { venue } = event;
  const available = Math.min(event.availableSeats, event.totalSeats);
  const percent =
    event.totalSeats > 0 ? Math.round((available / event.totalSeats) * 100) : 0;
  const lowSeats = percent <= 20;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    venue.address,
  )}`;

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: event.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch {
      // Share sheet dismissed: nothing to do.
    }
  };

  return (
    <section className="theme-color px-3 py-8 sm:px-6 lg:pl-25">
      <div className="mx-auto flex max-w-8xl flex-col gap-10 md:gap-14">
        {/* Actions */}
        <div className="flex w-fit items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
          <ActionBtn
            ariaLabel="Toggle watchlist"
            label={inWatchlist ? "In watchlist" : "Watchlist"}
            icon={inWatchlist ? <HiCheck size={18} /> : <HiPlus size={18} />}
            active={inWatchlist}
            onClick={() => setInWatchlist((v) => !v)}
          />
          <ActionBtn
            ariaLabel="Share this event"
            label={shared ? "Link copied" : "Share"}
            icon={shared ? <HiCheck size={18} /> : <HiShare size={18} />}
            active={shared}
            onClick={handleShare}
          />
        </div>

        {/* Bento: venue + price + seats */}
        <div>
          <Heading>Event details</Heading>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Venue (big) */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-[#6B2D5C]/70 via-[#241426] to-[#12131a] p-6 ring-1 ring-white/10 md:p-8 lg:col-span-7">
              <Rings className="-right-24 -top-24 size-96 text-[#F0983E]/20" />
              <div
                aria-hidden
                className="absolute -bottom-16 -left-10 size-48 rounded-full bg-[#F0983E]/15 blur-3xl"
              />

              <div className="relative">
                <p className="flex items-center gap-1.5 text-xs font-medium text-white/60">
                  <HiMapPin size={14} className="text-[#F0983E]" />
                  Venue
                </p>
                <h3 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-5xl">
                  {venue.name}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 md:text-base">
                  {venue.address}
                </p>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  <Chip>{venue.city}</Chip>
                  <Chip>{venue.state}</Chip>
                  <Chip>{venue.postalCode}</Chip>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#12131a] transition hover:bg-white/90"
                >
                  Open in Maps
                  <HiArrowTopRightOnSquare size={16} />
                </a>
              </div>
            </div>

            {/* Right column: price + seats */}
            <div className="grid gap-4 lg:col-span-5">
              {/* Price */}
              <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#6B2D5C] to-[#F0983E] p-6 md:p-7">
                <HiTicket
                  aria-hidden
                  className="absolute -right-4 -top-4 size-32 -rotate-12 text-white/15"
                />
                <p className="relative text-xs font-medium text-white/80">
                  Ticket price
                </p>
                <p className="relative mt-1 text-5xl font-extrabold tracking-tight text-white md:text-6xl">
                  ₹{event.ticketPrice.toLocaleString("en-IN")}
                </p>
                <p className="relative mt-1 text-xs text-white/75">
                  per ticket
                </p>
              </div>

              {/* Seats */}
              <div className="flex items-center gap-5 rounded-3xl bg-white/4 p-5 ring-1 ring-white/10 md:p-6">
                <SeatRing percent={percent} />
                <div className="min-w-0">
                  <p className="text-xs text-white/50">Available seats</p>
                  <p className="mt-0.5 text-3xl font-extrabold text-white">
                    {available.toLocaleString("en-IN")}
                  </p>
                  <p className="text-sm text-white/50">
                    of {event.totalSeats.toLocaleString("en-IN")} total
                  </p>
                  {lowSeats && (
                    <span className="mt-2 inline-block rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300">
                      Filling fast
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sponsors */}
        {event.sponsors.length > 0 && (
          <div>
            <Heading>Available in sponsor</Heading>
            <ul className="flex flex-wrap gap-3">
              {event.sponsors.map((s) => (
                <SponsorTile key={s.name} sponsor={s} />
              ))}
            </ul>
          </div>
        )}

        {/* Performers */}
        {event.performers.length > 0 && (
          <div>
            <Heading>Performers</Heading>
            <ul className="-mx-3 flex snap-x gap-3 overflow-x-auto px-3 pb-2 sm:mx-0 sm:px-0 md:gap-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
              {event.performers.map((p) => (
                <PortraitCard key={`${p.name}-${p.role}`} person={p} />
              ))}
            </ul>
          </div>
        )}

        {/* Organizers */}
        {event.organizers.length > 0 && (
          <div>
            <Heading>Organizers</Heading>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {event.organizers.map((p) => (
                <li
                  key={`${p.name}-${p.role}`}
                  className="relative flex items-center gap-4 overflow-hidden rounded-3xl bg-white/4 p-4 ring-1 ring-white/10 transition duration-300 hover:ring-[#F0983E]/50"
                >
                  <Avatar person={p} size={56} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white md:text-base">
                      {p.name}
                    </p>
                    {p.role && (
                      <p className="mt-0.5 truncate text-xs text-white/50">
                        {p.role}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventDetails;
