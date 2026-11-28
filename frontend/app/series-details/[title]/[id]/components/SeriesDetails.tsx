"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import {
  HiBookmark,
  HiCheck,
  HiClock,
  HiHandThumbDown,
  HiHandThumbUp,
  HiLockClosed,
  HiPlay,
  HiShare,
  HiUser,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface Episode {
  id: string | number;
  number: number;
  title: string;
  duration: string; // "42 min"
  description: string;
  thumbnail?: string; // falls back to a gradient
  free: boolean; // false = needs a subscription
  href?: string; // watch page
}

export interface Season {
  number: number;
  episodes: Episode[];
}

interface Person {
  name: string;
  role: string;
  image?: string;
}

export interface SeriesData {
  rating: number; // out of 10
  views: number;
  likes: number;
  seasons: Season[];
  cast: Person[];
}

const sample: SeriesData = {
  rating: 8.6,
  views: 3420000,
  likes: 21400,
  seasons: [
    {
      number: 1,
      episodes: [
        {
          id: "1-1",
          number: 1,
          title: "The Line",
          duration: "42 min",
          description:
            "A family wakes up to find their village on the wrong side of a new border.",
          thumbnail: "/img/series/s1e1.jpg",
          free: true,
          href: "/watch-series/batware/1/1",
        },
        {
          id: "1-2",
          number: 2,
          title: "Last Train",
          duration: "45 min",
          description:
            "Rumours spread as the last train out of the city prepares to leave.",
          thumbnail: "/img/series/s1e2.jpg",
          free: true,
          href: "/watch-series/batware/1/2",
        },
        {
          id: "1-3",
          number: 3,
          title: "Broken Promises",
          duration: "40 min",
          description:
            "An old friendship is tested when loyalties are forced into the open.",
          thumbnail: "/img/series/s1e3.jpg",
          free: false,
          href: "/watch-series/batware/1/3",
        },
        {
          id: "1-4",
          number: 4,
          title: "No Man's Land",
          duration: "48 min",
          description: "A dangerous crossing changes the family forever.",
          thumbnail: "/img/series/s1e4.jpg",
          free: false,
          href: "/watch-series/batware/1/4",
        },
      ],
    },
    {
      number: 2,
      episodes: [
        {
          id: "2-1",
          number: 1,
          title: "New Beginnings",
          duration: "44 min",
          description:
            "Months later, the survivors try to rebuild in a city that does not want them.",
          free: false,
          href: "/watch-series/batware/2/1",
        },
        {
          id: "2-2",
          number: 2,
          title: "Ashes",
          duration: "41 min",
          description: "A secret from the journey comes back to haunt them.",
          free: false,
          href: "/watch-series/batware/2/2",
        },
        {
          id: "2-3",
          number: 3,
          title: "Home",
          duration: "50 min",
          description: "The season ends with a choice no one is ready for.",
          free: false,
          href: "/watch-series/batware/2/3",
        },
      ],
    },
  ],
  cast: [
    { name: "Aarav Sharma", role: "Lead" },
    { name: "Meera Kapoor", role: "Lead" },
    { name: "Vikram Singh", role: "Supporting" },
    { name: "Neha Verma", role: "Supporting" },
  ],
};

interface SeriesDetailsProps {
  series?: SeriesData;
  onPlayEpisode?: (episode: Episode, season: number) => void;
  onSave?: (saved: boolean) => void;
}

/* -------------------------------------------------------------------------- */
/*  Helpers (no locale APIs, so server and client output always match)        */
/* -------------------------------------------------------------------------- */

const compact = (n: number) => {
  const trim = (v: number) => v.toFixed(1).replace(/\.0$/, "");
  if (n >= 1_000_000) return `${trim(n / 1_000_000)}M`;
  if (n >= 1_000) return `${trim(n / 1_000)}K`;
  return String(n);
};

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

const Heading = ({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
}) => (
  <div className="mb-5 flex items-end justify-between gap-3">
    <h2 className="flex items-center gap-3 text-xl font-bold tracking-tight text-white md:text-2xl">
      {children}
    </h2>
    {aside}
  </div>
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

const EpisodeRow = ({
  episode,
  onPlay,
}: {
  episode: Episode;
  onPlay: () => void;
}) => {
  const [failed, setFailed] = useState(false);
  const showImage = episode.thumbnail && !failed;

  const content = (
    <>
      {/* Thumbnail */}
      <span className="relative block aspect-video w-36 shrink-0 overflow-hidden rounded-xl bg-linear-to-br from-[#6B2D5C]/60 via-[#1a1b24] to-[#F0983E]/30 sm:w-52">
        {showImage && (
          <Image
            src={episode.thumbnail as string}
            alt=""
            fill
            sizes="208px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setFailed(true)}
          />
        )}
        <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/40">
          <span className="grid size-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition group-hover:bg-linear-to-r group-hover:from-[#6B2D5C] group-hover:to-[#F0983E]">
            {episode.free ? <HiPlay size={20} /> : <HiLockClosed size={18} />}
          </span>
        </span>
      </span>

      {/* Info */}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-sm font-bold text-white md:text-base">
            {episode.number}. {episode.title}
          </span>
          {episode.free ? (
            <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
              Free
            </span>
          ) : (
            <span className="flex items-center gap-1 rounded bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-1.5 py-0.5 text-[10px] font-bold text-white">
              <HiLockClosed size={10} /> Premium
            </span>
          )}
        </span>
        <span className="mt-1 flex items-center gap-1 text-xs text-white/50">
          <HiClock size={13} /> {episode.duration}
        </span>
        <span className="mt-2 line-clamp-2 block text-xs leading-relaxed text-white/65 md:text-sm">
          {episode.description}
        </span>
      </span>
    </>
  );

  const cls =
    "group flex gap-3 rounded-2xl border border-white/10 bg-white/4 p-3 transition duration-300 hover:border-[#F0983E]/50 hover:bg-white/6 md:gap-4 md:p-4";

  return (
    <li>
      {episode.href ? (
        <Link href={episode.href} onClick={onPlay} className={cls}>
          {content}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onPlay}
          className={`${cls} w-full text-left`}
        >
          {content}
        </button>
      )}
    </li>
  );
};

const PersonPill = ({ person }: { person: Person }) => {
  const [failed, setFailed] = useState(false);
  const showImage = person.image && !failed;

  return (
    <li className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pl-2 pr-5 transition-colors duration-300 hover:border-[#F0983E]/50">
      <span className="inline-flex size-12 shrink-0 rounded-full bg-linear-to-br from-[#6B2D5C] to-[#F0983E] p-0.5">
        <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-[#1a1b24]">
          {showImage ? (
            <Image
              src={person.image as string}
              alt={person.name}
              fill
              sizes="48px"
              className="object-cover"
              onError={() => setFailed(true)}
            />
          ) : (
            <HiUser
              aria-label={`${person.name} (no photo)`}
              size={26}
              className="mt-1 text-white/45"
            />
          )}
        </span>
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-white">
          {person.name}
        </p>
        <p className="truncate text-xs text-white/50">{person.role}</p>
      </div>
    </li>
  );
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const SeriesDetails = ({
  series = sample,
  onPlayEpisode,
  onSave,
}: SeriesDetailsProps) => {
  const [seasonNumber, setSeasonNumber] = useState(
    series.seasons[0]?.number ?? 1,
  );
  const [vote, setVote] = useState<"like" | "dislike" | null>(null);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  const season =
    series.seasons.find((s) => s.number === seasonNumber) ?? series.seasons[0];
  const likeCount = series.likes + (vote === "like" ? 1 : 0);
  const seasonCount = series.seasons.length;

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch {
      // Share sheet dismissed: nothing to do.
    }
  };

  const toggleSave = () => {
    const next = !saved;
    setSaved(next);
    onSave?.(next);
  };

  return (
    <section className="theme-color px-3 py-8 sm:px-6 lg:pl-25">
      <div className="mx-auto flex max-w-8xl flex-col gap-10 md:gap-14">
        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
            <ActionBtn
              ariaLabel="Like"
              label={compact(likeCount)}
              icon={<HiHandThumbUp size={18} />}
              active={vote === "like"}
              onClick={() => setVote(vote === "like" ? null : "like")}
            />
            <ActionBtn
              ariaLabel="Dislike"
              label="Dislike"
              icon={<HiHandThumbDown size={18} />}
              active={vote === "dislike"}
              onClick={() => setVote(vote === "dislike" ? null : "dislike")}
            />
          </div>

          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
            <ActionBtn
              ariaLabel="Share this series"
              label={shared ? "Link copied" : "Share"}
              icon={shared ? <HiCheck size={18} /> : <HiShare size={18} />}
              active={shared}
              onClick={handleShare}
            />
            <ActionBtn
              ariaLabel="Save to watchlist"
              label={saved ? "Saved" : "Save"}
              icon={<HiBookmark size={18} />}
              active={saved}
              onClick={toggleSave}
            />
          </div>
        </div>

        {/* Seasons + episodes */}
        {season && (
          <div>
            <Heading
              aside={
                <span className="text-xs text-white/50 md:text-sm">
                  {season.episodes.length}{" "}
                  {season.episodes.length === 1 ? "episode" : "episodes"}
                </span>
              }
            >
              Episodes
            </Heading>

            {seasonCount > 1 && (
              <div
                role="tablist"
                aria-label="Seasons"
                className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
              >
                {series.seasons.map((s) => {
                  const active = s.number === season.number;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSeasonNumber(s.number)}
                      className={`shrink-0 cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
                        active
                          ? "bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-white"
                          : "border border-white/10 bg-white/5 text-white/75 hover:border-[#F0983E]/50 hover:text-white"
                      }`}
                    >
                      Season {s.number}
                    </button>
                  );
                })}
              </div>
            )}

            <ul className="flex flex-col gap-3">
              {season.episodes.map((ep) => (
                <EpisodeRow
                  key={ep.id}
                  episode={ep}
                  onPlay={() => onPlayEpisode?.(ep, season.number)}
                />
              ))}
            </ul>
          </div>
        )}

        {/* Cast */}
        {series.cast.length > 0 && (
          <div>
            <Heading>Cast</Heading>
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {series.cast.map((p) => (
                <PersonPill key={`${p.name}-${p.role}`} person={p} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default SeriesDetails;
