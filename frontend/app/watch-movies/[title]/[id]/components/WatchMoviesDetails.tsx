"use client";

import React, { useState, type FormEvent } from "react";
import {
  HiArrowDownTray,
  HiBookmark,
  HiCheck,
  HiChevronDown,
  HiChevronUp,
  HiClock,
  HiHandThumbDown,
  HiHandThumbUp,
  HiOutlineStar,
  HiPencilSquare,
  HiShare,
  HiStar,
  HiXMark,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface Review {
  id: string | number;
  name: string;
  rating: number; // 1 to 5
  date: string; // already formatted, e.g. "12 Jul 2026"
  text: string;
}

export interface WatchMovie {
  title: string;
  description: string;
  certificate: string; // "U/A 13+"
  year: string;
  duration: string;
  languages: string[];
  genres: string[];
  likes: number;
  reviews: Review[];
}

const sample: WatchMovie = {
  title: "Batware 1947",
  description:
    "Set against the backdrop of 1947, Batware follows a family torn apart by borders drawn overnight. As old loyalties are tested, one man must choose between the home he knew and the future he never asked for. A story of loss, courage and the price of freedom, told through the eyes of the people who lived it.",
  certificate: "U/A 13+",
  year: "2026",
  duration: "2h 30 min",
  languages: ["Hindi", "Bhojpuri"],
  genres: ["Action", "Drama"],
  likes: 12840,
  reviews: [
    {
      id: 1,
      name: "Rohit S.",
      rating: 5,
      date: "12 Jul 2026",
      text: "Powerful story and brilliant performances. The second half stayed with me for days.",
    },
    {
      id: 2,
      name: "Priya M.",
      rating: 4,
      date: "10 Jul 2026",
      text: "Beautifully shot and emotional. A little slow in the middle but the climax makes up for it.",
    },
    {
      id: 3,
      name: "Aman K.",
      rating: 5,
      date: "08 Jul 2026",
      text: "One of the best period dramas I have watched in a long time. The music is excellent.",
    },
    {
      id: 4,
      name: "Neha T.",
      rating: 3,
      date: "05 Jul 2026",
      text: "Good performances, but the screenplay felt stretched in a few places.",
    },
    {
      id: 5,
      name: "Vikas R.",
      rating: 4,
      date: "02 Jul 2026",
      text: "Great direction and strong supporting cast. Worth watching with family.",
    },
    {
      id: 6,
      name: "Sana P.",
      rating: 2,
      date: "28 Jun 2026",
      text: "Expected more from the story. Visuals were nice though.",
    },
  ],
};

const PREVIEW_COUNT = 3;
const MIN_REVIEW = 10;
const MAX_REVIEW = 500;

interface WatchMoviesDetailsProps {
  movie?: WatchMovie;
  onSubmitReview?: (review: {
    rating: number;
    text: string;
  }) => Promise<void> | void;
  onDownload?: () => void;
  onSave?: (saved: boolean) => void;
}

/* -------------------------------------------------------------------------- */
/*  Helpers (no locale APIs, so server and client output always match)        */
/* -------------------------------------------------------------------------- */

/** 12840 -> "12.8K" */
const compact = (n: number) => {
  const trim = (v: number) => v.toFixed(1).replace(/\.0$/, "");
  if (n >= 1_000_000) return `${trim(n / 1_000_000)}M`;
  if (n >= 1_000) return `${trim(n / 1_000)}K`;
  return String(n);
};

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-white md:text-2xl">
    <span className="h-5 w-1 rounded-full bg-linear-to-b from-[#6B2D5C] to-[#F0983E]" />
    {children}
  </h2>
);

const Stars = ({ value, size = 16 }: { value: number; size?: number }) => (
  <span
    className="flex items-center gap-0.5"
    role="img"
    aria-label={`${value} out of 5 stars`}
  >
    {[1, 2, 3, 4, 5].map((n) =>
      n <= value ? (
        <HiStar key={n} size={size} className="text-[#F0983E]" />
      ) : (
        <HiOutlineStar key={n} size={size} className="text-white/25" />
      ),
    )}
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

const ReviewCard = ({ review }: { review: Review }) => (
  <li className="rounded-2xl border border-white/10 bg-white/4 p-4 md:p-5">
    <div className="flex items-start gap-3">
      <span
        aria-hidden
        className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#6B2D5C] to-[#F0983E] text-sm font-bold text-white"
      >
        {review.name.charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="truncate text-sm font-bold text-white">{review.name}</p>
          <span className="text-xs text-white/40">{review.date}</span>
        </div>
        <div className="mt-1">
          <Stars value={review.rating} size={14} />
        </div>
      </div>
    </div>
    <p className="mt-3 text-sm leading-relaxed text-white/75">{review.text}</p>
  </li>
);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

const WatchMoviesDetails = ({
  movie = sample,
  onSubmitReview,
  onDownload,
  onSave,
}: WatchMoviesDetailsProps) => {
  const [vote, setVote] = useState<"like" | "dislike" | null>(null);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const [reviews, setReviews] = useState<Review[]>(movie.reviews);
  const [showAll, setShowAll] = useState(false);
  const [writing, setWriting] = useState(false);
  const [myRating, setMyRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [myText, setMyText] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [thanks, setThanks] = useState(false);

  const likeCount = movie.likes + (vote === "like" ? 1 : 0);

  // Rating summary from the reviews in state, so it updates after a new review.
  const count = reviews.length;
  const average =
    count > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  const visibleReviews = showAll ? reviews : reviews.slice(0, PREVIEW_COUNT);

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

  const toggleSave = () => {
    const next = !saved;
    setSaved(next);
    onSave?.(next);
  };

  const submitReview = async (e: FormEvent) => {
    e.preventDefault();
    if (myRating < 1) {
      setFormError("Tap a star to rate this movie.");
      return;
    }
    if (myText.trim().length < MIN_REVIEW) {
      setFormError(`Write at least ${MIN_REVIEW} characters.`);
      return;
    }

    setSubmitting(true);
    setFormError("");
    try {
      await onSubmitReview?.({ rating: myRating, text: myText.trim() });
      setReviews((list) => [
        {
          id: `new-${list.length}`,
          name: "You",
          rating: myRating,
          date: "Just now",
          text: myText.trim(),
        },
        ...list,
      ]);
      setMyRating(0);
      setMyText("");
      setWriting(false);
      setThanks(true);
      setTimeout(() => setThanks(false), 4000);
    } catch {
      setFormError("Could not post your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const shownRating = hoverRating || myRating;

  return (
    <section className="theme-color px-3 py-8 sm:px-6 lg:pl-25">
      <div className="mx-auto flex max-w-8xl flex-col gap-10 md:gap-14">
        {/* Movie details */}
        <div>
          <h1 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
            {movie.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-white/80 md:text-base">
            <span className="rounded border border-white/40 px-1.5 py-0.5 text-xs font-bold text-white/90">
              {movie.certificate}
            </span>
            <span>{movie.year}</span>
            <span className="flex items-center gap-1.5">
              <HiClock size={18} className="text-[#F0983E]" />
              {movie.duration}
            </span>
            <span>{movie.languages.join(", ")}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {movie.genres.map((g) => (
              <span
                key={g}
                className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-white/90"
              >
                {g}
              </span>
            ))}
          </div>

          <p
            className={`mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg ${
              expanded ? "" : "line-clamp-3"
            }`}
          >
            {movie.description}
          </p>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 cursor-pointer text-sm font-semibold text-[#F0983E] transition-colors hover:text-[#F0983E]/80"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        </div>

        {/* Actions: like, dislike, share, save, download */}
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

          <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
            <ActionBtn
              ariaLabel="Share this movie"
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
            <ActionBtn
              ariaLabel="Download"
              label="Download"
              icon={<HiArrowDownTray size={18} />}
              onClick={() => onDownload?.()}
            />
          </div>
        </div>

        {/* Reviews */}
        <div>
          <Heading>Reviews</Heading>

          <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:gap-10">
            {/* Summary + write review */}
            <div className="flex flex-col gap-4 self-start">
              <div className="rounded-3xl border border-white/10 bg-white/4 p-5 md:p-6">
                <div className="flex items-center gap-4">
                  <p className="text-5xl font-extrabold text-white">
                    {average.toFixed(1)}
                  </p>
                  <div>
                    <Stars value={Math.round(average)} size={18} />
                    <p className="mt-1 text-xs text-white/50">
                      {count} {count === 1 ? "review" : "reviews"}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {distribution.map(({ star, count: c }) => (
                    <li key={star} className="flex items-center gap-3 text-xs">
                      <span className="w-3 text-white/60">{star}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                        <span
                          className="block h-full rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E]"
                          style={{
                            width: `${count ? (c / count) * 100 : 0}%`,
                          }}
                        />
                      </span>
                      <span className="w-5 text-right text-white/50">{c}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    setWriting((v) => !v);
                    setFormError("");
                  }}
                  aria-expanded={writing}
                  className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-4 py-3 text-sm font-bold text-white transition hover:brightness-110"
                >
                  {writing ? (
                    <HiXMark size={18} />
                  ) : (
                    <HiPencilSquare size={18} />
                  )}
                  {writing ? "Cancel" : "Write a review"}
                </button>

                {thanks && (
                  <p
                    role="status"
                    className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-300"
                  >
                    <HiCheck size={14} /> Thanks, your review was posted.
                  </p>
                )}
              </div>

              {writing && (
                <form
                  onSubmit={submitReview}
                  noValidate
                  className="rounded-3xl border border-white/10 bg-[#12131a]/80 p-5 backdrop-blur-xl md:p-6"
                >
                  <p className="text-sm font-bold text-white">Your rating</p>
                  <div
                    role="radiogroup"
                    aria-label="Your rating"
                    className="mt-2 flex gap-1"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={myRating === n}
                        aria-label={`${n} star${n > 1 ? "s" : ""}`}
                        onMouseEnter={() => setHoverRating(n)}
                        onClick={() => {
                          setMyRating(n);
                          setFormError("");
                        }}
                        className="cursor-pointer p-0.5 transition-transform hover:scale-110"
                      >
                        {n <= shownRating ? (
                          <HiStar size={30} className="text-[#F0983E]" />
                        ) : (
                          <HiOutlineStar size={30} className="text-white/30" />
                        )}
                      </button>
                    ))}
                  </div>

                  <label className="mt-4 block">
                    <span className="text-sm font-bold text-white">
                      Your review
                    </span>
                    <textarea
                      value={myText}
                      onChange={(e) => {
                        setMyText(e.target.value.slice(0, MAX_REVIEW));
                        setFormError("");
                      }}
                      rows={4}
                      placeholder="Share what you liked or disliked"
                      className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#F0983E]/70 focus:bg-white/8"
                    />
                    <span className="mt-1 block text-right text-[11px] text-white/40">
                      {myText.length}/{MAX_REVIEW}
                    </span>
                  </label>

                  {formError && (
                    <p role="alert" className="mt-2 text-xs text-red-400">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-4 w-full cursor-pointer rounded-xl border border-[#F0983E]/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-4 py-3 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Posting..." : "Post review"}
                  </button>
                </form>
              )}
            </div>

            {/* Review list */}
            <div>
              {count === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-white/50">
                  No reviews yet. Be the first to write one.
                </p>
              ) : (
                <>
                  <ul className="flex flex-col gap-3">
                    {visibleReviews.map((r) => (
                      <ReviewCard key={r.id} review={r} />
                    ))}
                  </ul>

                  {count > PREVIEW_COUNT && (
                    <button
                      type="button"
                      onClick={() => setShowAll((v) => !v)}
                      aria-expanded={showAll}
                      className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#F0983E]/60"
                    >
                      {showAll
                        ? "Show fewer reviews"
                        : `Show all reviews (${count})`}
                      {showAll ? (
                        <HiChevronUp size={18} />
                      ) : (
                        <HiChevronDown size={18} />
                      )}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WatchMoviesDetails;
