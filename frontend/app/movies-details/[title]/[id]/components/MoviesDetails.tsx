"use client";

import Image from "next/image";
import React, { useState } from "react";
import {
  HiArrowTopRightOnSquare,
  HiBuildingOffice2,
  HiCheck,
  HiEnvelope,
  HiHandThumbDown,
  HiHandThumbUp,
  HiMapPin,
  HiPlus,
  HiShare,
  HiUser,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

interface Person {
  name: string;
  role: string;
  image?: string; // optional: falls back to an avatar
}

export interface MovieDetailsData {
  title: string;
  synopsis: string;
  director: Person & { bio?: string };
  cast: Person[];
  crew: Person[];
  company: {
    productionHouse: string;
    address: string;
    state: string;
    country: string;
    email: string;
  };
  likes: number;
}

const sample: MovieDetailsData = {
  title: "Batware 1947",
  synopsis:
    "Set against the backdrop of 1947, Batware follows a family torn apart by borders drawn overnight. As old loyalties are tested, one man must choose between the home he knew and the future he never asked for. A story of loss, courage and the price of freedom, told through the eyes of the people who lived it.",
  director: {
    name: "Rajkumar Santoshi",
    role: "Director",
    image: "/img/movie-details/Rajkumar Santoshi.webp",
    bio: "Known for period dramas with grounded storytelling.",
  },
  cast: [
    {
      name: "Kanikka Kapur",
      image: "/img/movie-details/Kanikka Kapur.webp",
      role: "Lead",
    },
    {
      name: "Sunny Deol",
      image: "/img/movie-details/Sunny Deol.webp",
      role: "Lead",
    },
    {
      name: "Preity Zinta",
      image: "/img/movie-details/Preity Zinta.webp",
      role: "Supporting",
    },
    {
      name: "Karan Deol",
      image: "/img/movie-details/Karan Deol.webp",
      role: "Supporting",
    },
    {
      name: "Ali Fazal",
      image: "/img/movie-details/Ali Fazal.webp",
      role: "Supporting",
    },
    {
      name: "Abhimanyu Singh",
      image: "/img/movie-details/Abhimanyu Singh.webp",
      role: "Cameo",
    },
  ],
  crew: [
    {
      name: "Ali Fazal",
      image: "/img/movie-details/Ali Fazal.webp",
      role: "Supporting",
    },
    { name: "Kavita Rao", image: "/img/people/crew-2.jpg", role: "Writer" },
    {
      name: "Sameer Joshi",
      image: "/img/people/crew-3.jpg",
      role: "Music Director",
    },
    {
      name: "Pooja Nair",
      image: "/img/people/crew-4.jpg",
      role: "Cinematographer",
    },
    { name: "Imran Ali", image: "/img/people/crew-5.jpg", role: "Editor" },
    {
      name: "Deepak Yadav",
      image: "/img/people/crew-6.jpg",
      role: "Action Director",
    },
  ],
  company: {
    productionHouse: "Marflix Pictures Private Limited",
    address:
      "136/A E V Charger Sai Siddharth, 10th Road, Near Laxmi Nagar Hall, Khar West, Mumbai, Maharashtra, 400052, India",
    state: "Maharashtra",
    country: "India",
    email: "accounts@marflix.in",
  },
  likes: 1280,
};

interface MoviesDetailsProps {
  movie?: MovieDetailsData;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "people", label: "Cast & Crew" },
  { id: "company", label: "Company" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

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

/** Pill-shaped person: avatar + name + role. */
const PersonPill = ({ person }: { person: Person }) => (
  <li className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pl-2 pr-5 transition-colors duration-300 hover:border-[#F0983E]/50 hover:bg-white/8">
    <Avatar person={person} size={48} />
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-white">{person.name}</p>
      <p className="truncate text-xs text-white/50">{person.role}</p>
    </div>
  </li>
);

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-4 text-sm font-semibold text-white/50">{children}</h3>
);

interface SideBtnProps {
  label: string;
  ariaLabel?: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}

const SideBtn = ({
  label,
  ariaLabel,
  icon,
  active = false,
  onClick,
}: SideBtnProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    aria-label={ariaLabel ?? label}
    className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl px-3 py-3 text-xs font-semibold transition-all duration-300 ${
      active
        ? "bg-linear-to-br from-[#6B2D5C] to-[#F0983E] text-white"
        : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const MoviesDetails = ({ movie = sample }: MoviesDetailsProps) => {
  const [tab, setTab] = useState<TabId>("overview");
  const [inWatchlist, setInWatchlist] = useState(false);
  const [vote, setVote] = useState<"like" | "dislike" | null>(null);
  const [shared, setShared] = useState(false);

  const likeCount = movie.likes + (vote === "like" ? 1 : 0);
  const { company } = movie;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.address,
  )}`;

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: movie.title, url });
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
      <div className="mx-auto grid max-w-8xl gap-6 lg:grid-cols-[1fr_300px] lg:gap-10">
        {/* Side rail: actions (top on mobile, sticky on desktop) */}
        <aside className="order-first lg:order-last">
          <div className="top-24 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/4 p-4 lg:sticky">
            <div className="grid grid-cols-4 gap-2 lg:grid-cols-2">
              <SideBtn
                label={inWatchlist ? "Added" : "Watchlist"}
                ariaLabel="Toggle watchlist"
                icon={
                  inWatchlist ? <HiCheck size={20} /> : <HiPlus size={20} />
                }
                active={inWatchlist}
                onClick={() => setInWatchlist((v) => !v)}
              />
              <SideBtn
                label={shared ? "Copied" : "Share"}
                ariaLabel="Share this movie"
                icon={shared ? <HiCheck size={20} /> : <HiShare size={20} />}
                active={shared}
                onClick={handleShare}
              />
              <SideBtn
                label={likeCount.toLocaleString("en-IN")}
                ariaLabel="Like"
                icon={<HiHandThumbUp size={20} />}
                active={vote === "like"}
                onClick={() => setVote(vote === "like" ? null : "like")}
              />
              <SideBtn
                label="Dislike"
                icon={<HiHandThumbDown size={20} />}
                active={vote === "dislike"}
                onClick={() => setVote(vote === "dislike" ? null : "dislike")}
              />
            </div>

            <div className="hidden border-t border-white/10 pt-4 lg:block">
              <p className="text-xs text-white/50">Directed by</p>
              <p className="mt-1 text-sm font-bold text-white">
                {movie.director.name}
              </p>
              <p className="mt-3 text-xs text-white/50">Production house</p>
              <p className="mt-1 text-sm font-bold text-white">
                {company.productionHouse}
              </p>
            </div>
          </div>
        </aside>

        {/* Main: tabs */}
        <div className="min-w-0">
          <div
            role="tablist"
            aria-label="Movie details"
            className="mb-8 flex gap-6 border-b border-white/10 md:gap-10"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`relative cursor-pointer pb-3 text-sm font-semibold transition-colors duration-300 md:text-base ${
                  tab === t.id
                    ? "text-white"
                    : "text-white/45 hover:text-white/80"
                }`}
              >
                {t.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E] transition-opacity duration-300 ${
                    tab === t.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Overview */}
          {tab === "overview" && (
            <div
              role="tabpanel"
              id="panel-overview"
              aria-labelledby="tab-overview"
              className="flex flex-col gap-10"
            >
              <div>
                <SubHeading>Synopsis</SubHeading>
                <p className="max-w-3xl text-base leading-8 text-white/80 md:text-lg">
                  {movie.synopsis}
                </p>
              </div>

              <div>
                <SubHeading>Director</SubHeading>
                <ul className="grid">
                  <PersonPill person={movie.director} />
                </ul>
                {movie.director.bio && (
                  <p className="mt-3 max-w-xl text-sm text-white/60">
                    {movie.director.bio}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Cast & crew */}
          {tab === "people" && (
            <div
              role="tabpanel"
              id="panel-people"
              aria-labelledby="tab-people"
              className="flex flex-col gap-10"
            >
              <div>
                <SubHeading>Cast</SubHeading>
                <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {movie.cast.map((p) => (
                    <PersonPill key={p.name} person={p} />
                  ))}
                </ul>
              </div>
              <div>
                <SubHeading>Crew</SubHeading>
                <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {movie.crew.map((p) => (
                    <PersonPill key={`${p.role}-${p.name}`} person={p} />
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Company */}
          {tab === "company" && (
            <div
              role="tabpanel"
              id="panel-company"
              aria-labelledby="tab-company"
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/4"
            >
              <div className="flex items-center gap-4 bg-linear-to-r from-[#6B2D5C]/60 to-[#F0983E]/25 p-6 md:p-8">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/12 text-white">
                  <HiBuildingOffice2 size={28} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-white/65">Production house</p>
                  <h3 className="text-lg font-bold text-white md:text-2xl">
                    {company.productionHouse}
                  </h3>
                </div>
              </div>

              <div className="grid gap-6 p-6 md:grid-cols-2 md:p-8">
                <div>
                  <p className="text-xs text-white/50">Address</p>
                  <p className="mt-1 text-sm leading-relaxed font-semibold text-white md:text-base">
                    {company.address}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-white/50">State</p>
                    <p className="mt-1 text-sm font-semibold text-white md:text-base">
                      {company.state}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Country</p>
                    <p className="mt-1 text-sm font-semibold text-white md:text-base">
                      {company.country}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-white/10 p-6 md:px-8">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-5 py-2.5 text-sm font-semibold text-white transition-[filter] hover:brightness-110"
                >
                  <HiMapPin size={18} />
                  Open in Maps
                  <HiArrowTopRightOnSquare size={14} />
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F0983E]/50"
                >
                  <HiEnvelope size={18} />
                  {company.email}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MoviesDetails;
