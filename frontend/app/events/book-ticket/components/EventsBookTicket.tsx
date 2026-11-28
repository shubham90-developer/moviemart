"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  HiArrowLeft,
  HiArrowRight,
  HiCalendarDays,
  HiCheck,
  HiChevronLeft,
  HiChevronRight,
  HiPause,
  HiPlay,
  HiSpeakerWave,
  HiSpeakerXMark,
} from "react-icons/hi2";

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

/* -------------------------------------------------------------------------- */
/*  Types + sample data (replace with your API data)                          */
/* -------------------------------------------------------------------------- */

export interface SponsorType {
  id: string;
  name: string; // "Normal", "VIP", "VVIP"
  price: number; // rupees, per sponsor
  totalSeats: number;
  availableSeats: number;
}

export interface BookingEvent {
  title: string;
  video: string; // background video (mp4 / webm)
  videoPoster?: string;
  backHref?: string;
  /** Days the event runs, as "YYYY-MM-DD". Only these can be picked. */
  dates: string[];
  sponsorTypes: SponsorType[];
  participationTypes: string[];
}

export interface BookingOrder {
  date: string; // YYYY-MM-DD
  sponsors: number;
  sponsorTypeId: string;
  participationType: string;
  total: number;
}

const sampleEvent: BookingEvent = {
  title: "Mumbai Music Fest 2026",
  video: "/img/events/1.mp4",
  videoPoster: "/img/events/banner-frame.jpg",
  backHref: "/events",
  dates: ["2026-12-24", "2026-12-25", "2026-12-26"],
  sponsorTypes: [
    {
      id: "normal",
      name: "Normal",
      price: 100,
      totalSeats: 100,
      availableSeats: 96,
    },
    { id: "vip", name: "VIP", price: 500, totalSeats: 50, availableSeats: 20 },
    {
      id: "vvip",
      name: "VVIP",
      price: 1000,
      totalSeats: 20,
      availableSeats: 3,
    },
  ],
  participationTypes: ["Individual", "Company / Brand", "Group"],
};

const MAX_SPONSORS = 10;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/* -------------------------------------------------------------------------- */
/*  Helpers (no locale / current-time APIs, so server and client always match)*/
/* -------------------------------------------------------------------------- */

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (y: number, m: number, d: number) =>
  `${y}-${pad(m + 1)}-${pad(d)}`;

const parseIso = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
};

const formatDate = (iso: string) => {
  const { y, m, d } = parseIso(iso);
  return `${d} ${MONTHS[m].slice(0, 3)} ${y}`;
};

/** "24 Dec 2026", "24 – 26 Dec 2026" or "30 Dec 2026 – 2 Jan 2027" */
const formatRange = (dates: string[]) => {
  const sorted = [...dates].sort();
  const a = parseIso(sorted[0]);
  const b = parseIso(sorted[sorted.length - 1]);
  if (sorted.length === 1 || (a.y === b.y && a.m === b.m && a.d === b.d))
    return formatDate(sorted[0]);
  if (a.y === b.y && a.m === b.m)
    return `${a.d} – ${b.d} ${MONTHS[a.m].slice(0, 3)} ${a.y}`;
  return `${formatDate(sorted[0])} – ${formatDate(sorted[sorted.length - 1])}`;
};

/** Indian digit grouping: 1234567 -> ₹12,34,567 */
const inr = (n: number) => {
  const s = Math.round(n).toString();
  if (s.length <= 3) return `₹${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${rest},${last3}`;
};

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

const Step = ({
  n,
  title,
  hint,
  children,
}: {
  n: number;
  title: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div>
    <div className="mb-3 flex items-center gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-xs font-bold text-white">
        {n}
      </span>
      <h2 className="text-sm font-bold text-white md:text-base">{title}</h2>
      {hint && <span className="text-xs text-white/40">{hint}</span>}
    </div>
    {children}
  </div>
);

const ControlBtn = ({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:border-[#F0983E]/70 hover:bg-linear-to-r hover:from-[#6B2D5C] hover:to-[#F0983E] md:size-11"
  >
    {children}
  </button>
);

/** Month calendar where only the event's days can be chosen. */
const EventCalendar = ({
  dates,
  value,
  onChange,
}: {
  dates: string[];
  value: string;
  onChange: (iso: string) => void;
}) => {
  const sorted = [...dates].sort();
  const first = parseIso(sorted[0]);
  const last = parseIso(sorted[sorted.length - 1]);
  const allowed = new Set(sorted);

  const [view, setView] = useState({ y: first.y, m: first.m });

  const firstIndex = first.y * 12 + first.m;
  const lastIndex = last.y * 12 + last.m;
  const viewIndex = view.y * 12 + view.m;

  const shift = (delta: number) => {
    const idx = viewIndex + delta;
    setView({ y: Math.floor(idx / 12), m: idx % 12 });
  };

  const startWeekday = new Date(view.y, view.m, 1).getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array<null>(startWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shift(-1)}
          disabled={viewIndex <= firstIndex}
          aria-label="Previous month"
          className="grid size-8 cursor-pointer place-items-center rounded-full text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <HiChevronLeft size={18} />
        </button>
        <p className="text-sm font-bold text-white">
          {MONTHS[view.m]} {view.y}
        </p>
        <button
          type="button"
          onClick={() => shift(1)}
          disabled={viewIndex >= lastIndex}
          aria-label="Next month"
          className="grid size-8 cursor-pointer place-items-center rounded-full text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <HiChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((w) => (
          <span
            key={w}
            className="pb-1 text-[11px] font-semibold text-white/40"
          >
            {w}
          </span>
        ))}

        {cells.map((day, i) => {
          if (day === null) return <span key={`e${i}`} />;
          const iso = toIso(view.y, view.m, day);
          const enabled = allowed.has(iso);
          const selected = value === iso;

          return (
            <button
              key={iso}
              type="button"
              disabled={!enabled}
              onClick={() => onChange(iso)}
              aria-pressed={selected}
              aria-label={formatDate(iso)}
              className={`aspect-square rounded-xl text-sm font-semibold transition ${
                selected
                  ? "bg-linear-to-br from-[#6B2D5C] to-[#F0983E] text-white shadow-[0_6px_18px_rgba(240,152,62,0.35)]"
                  : enabled
                    ? "cursor-pointer bg-white/10 text-white hover:bg-[#F0983E]/25"
                    : "cursor-not-allowed text-white/20"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

interface EventsBookTicketProps {
  event?: BookingEvent;
  onCheckout?: (order: BookingOrder) => Promise<void> | void;
}

const EventsBookTicket = ({
  event = sampleEvent,
  onCheckout,
}: EventsBookTicketProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true); // autoplay needs muted

  const [sponsors, setSponsors] = useState(1);
  const [date, setDate] = useState("");
  const [typeId, setTypeId] = useState("");
  const [participation, setParticipation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Respect "reduce motion": start the background video paused.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
    }
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const selectedType = event.sponsorTypes.find((t) => t.id === typeId);
  const maxQty = Math.min(
    MAX_SPONSORS,
    selectedType ? selectedType.availableSeats : MAX_SPONSORS,
  );
  const total = selectedType ? selectedType.price * sponsors : 0;

  const chooseType = (t: SponsorType) => {
    if (t.availableSeats <= 0) return;
    setTypeId(t.id);
    // Keep the count within the seats left for this type.
    setSponsors((q) => Math.max(1, Math.min(q, t.availableSeats)));
  };

  const missing = [
    !date && "a day",
    !typeId && "a sponsor type",
    !participation && "a participation type",
  ].filter(Boolean) as string[];
  const ready = missing.length === 0;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!ready || !selectedType) return;

    setLoading(true);
    setError("");
    try {
      await onCheckout?.({
        date,
        sponsors,
        sponsorTypeId: selectedType.id,
        participationType: participation,
        total,
      });
    } catch {
      setError("Could not start checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative  overflow-x-clip bg-[#0b0b10] py-26 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      <Rings className="left-0 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />

      <div className="relative z-10 mx-auto w-full max-w-3xl px-3 sm:px-6">
        <form
          onSubmit={submit}
          className="overflow-hidden rounded-3xl border border-white/10 bg-[#12131a]/80 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        >
          {/* Top: event video with mute / play, event name and date */}
          <div className="relative h-52 w-full overflow-hidden bg-[#0b0b10] sm:h-64 md:h-80">
            <video
              ref={videoRef}
              src={event.video}
              poster={event.videoPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="absolute inset-0 size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[#12131a] via-[#12131a]/35 to-black/30"
            />

            <Link
              href={event.backHref ?? "/events"}
              className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white/85 backdrop-blur-sm transition hover:text-white"
            >
              <HiArrowLeft size={14} /> Back
            </Link>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-6 pb-4 md:px-8 md:pb-5">
              <div className="min-w-0">
                <h1 className="text-2xl font-extrabold leading-tight text-white md:text-4xl">
                  {event.title}
                </h1>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white/80 md:text-base">
                  <HiCalendarDays size={18} className="text-[#F0983E]" />
                  {formatRange(event.dates)}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                <ControlBtn
                  label={playing ? "Pause video" : "Play video"}
                  onClick={togglePlay}
                >
                  {playing ? <HiPause size={20} /> : <HiPlay size={20} />}
                </ControlBtn>
                <ControlBtn
                  label={muted ? "Unmute video" : "Mute video"}
                  onClick={toggleMute}
                >
                  {muted ? (
                    <HiSpeakerXMark size={20} />
                  ) : (
                    <HiSpeakerWave size={20} />
                  )}
                </ControlBtn>
              </div>
            </div>
          </div>

          <div className="border-y border-white/10 bg-linear-to-br from-[#6B2D5C]/35 via-transparent to-[#F0983E]/10 px-6 py-4 md:px-8">
            <h2 className="text-base font-bold text-white md:text-lg">
              Book sponsorship
            </h2>
            <p className="mt-0.5 text-sm text-white/60">
              Choose your day, sponsor type and quantity.
            </p>
          </div>

          <div className="space-y-8 p-6 md:p-8">
            {/* 1. How many sponsors */}
            <Step n={1} title="How many sponsors?" hint="1 to 10">
              <div
                role="radiogroup"
                aria-label="Number of sponsors"
                className="grid grid-cols-5 gap-2 sm:grid-cols-10"
              >
                {Array.from({ length: MAX_SPONSORS }, (_, i) => i + 1).map(
                  (n) => {
                    const disabled = n > maxQty;
                    const active = sponsors === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        disabled={disabled}
                        onClick={() => setSponsors(n)}
                        className={`aspect-square rounded-xl text-sm font-bold transition ${
                          active
                            ? "bg-linear-to-br from-[#6B2D5C] to-[#F0983E] text-white"
                            : disabled
                              ? "cursor-not-allowed border border-white/5 text-white/20"
                              : "cursor-pointer border border-white/10 bg-white/5 text-white hover:border-[#F0983E]/60"
                        }`}
                      >
                        {n}
                      </button>
                    );
                  },
                )}
              </div>
              {selectedType && maxQty < MAX_SPONSORS && (
                <p className="mt-2 text-xs text-[#F0983E]">
                  Only {selectedType.availableSeats} {selectedType.name}{" "}
                  {selectedType.availableSeats === 1 ? "seat" : "seats"} left.
                </p>
              )}
            </Step>

            {/* 2. Day */}
            <Step n={2} title="Which day are you attending?">
              <EventCalendar
                dates={event.dates}
                value={date}
                onChange={setDate}
              />
              <p className="mt-2 text-xs text-white/50">
                {date
                  ? `Selected: ${formatDate(date)}`
                  : "Pick one of the highlighted event days."}
              </p>
            </Step>

            {/* 3. Sponsor type */}
            <Step n={3} title="Select sponsor type">
              <div
                role="radiogroup"
                aria-label="Sponsor type"
                className="grid gap-3 sm:grid-cols-3"
              >
                {event.sponsorTypes.map((t) => {
                  const soldOut = t.availableSeats <= 0;
                  const active = typeId === t.id;
                  const low =
                    !soldOut && t.availableSeats <= t.totalSeats * 0.2;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      disabled={soldOut}
                      onClick={() => chooseType(t)}
                      className={`relative rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-[#F0983E] bg-[#F0983E]/10 shadow-[0_8px_30px_rgba(240,152,62,0.2)]"
                          : soldOut
                            ? "cursor-not-allowed border-white/5 bg-white/3 opacity-50"
                            : "cursor-pointer border-white/10 bg-white/5 hover:border-[#F0983E]/50"
                      }`}
                    >
                      {active && (
                        <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-white">
                          <HiCheck size={12} />
                        </span>
                      )}
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="mt-1 text-2xl font-extrabold text-white">
                        {inr(t.price)}
                      </p>
                      <dl className="mt-3 space-y-1 text-xs">
                        <div className="flex justify-between gap-2">
                          <dt className="text-white/50">Total seats</dt>
                          <dd className="font-semibold text-white/85">
                            {t.totalSeats}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-white/50">Available</dt>
                          <dd
                            className={`font-semibold ${
                              soldOut
                                ? "text-red-300"
                                : low
                                  ? "text-[#F0983E]"
                                  : "text-white/85"
                            }`}
                          >
                            {soldOut ? "Sold out" : t.availableSeats}
                          </dd>
                        </div>
                      </dl>
                    </button>
                  );
                })}
              </div>
            </Step>

            {/* 4. Participation type */}
            <Step n={4} title="Participation type">
              <div
                role="radiogroup"
                aria-label="Participation type"
                className="flex flex-wrap gap-2"
              >
                {event.participationTypes.map((p) => {
                  const active = participation === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setParticipation(p)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                        active
                          ? "bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-white"
                          : "border border-white/10 bg-white/5 text-white/80 hover:border-[#F0983E]/50 hover:text-white"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </Step>

            {/* Price summary */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h2 className="text-sm font-bold text-white md:text-base">
                Price summary
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50">Day</dt>
                  <dd className="font-semibold text-white">
                    {date ? formatDate(date) : "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50">Sponsor type</dt>
                  <dd className="font-semibold text-white">
                    {selectedType ? selectedType.name : "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50">Participation</dt>
                  <dd className="font-semibold text-white">
                    {participation || "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50">
                    {selectedType
                      ? `${inr(selectedType.price)} × ${sponsors}`
                      : `Sponsors × ${sponsors}`}
                  </dt>
                  <dd className="font-semibold text-white">
                    {selectedType ? inr(total) : "—"}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-end justify-between border-t border-white/10 pt-4">
                <span className="text-sm font-semibold text-white/70">
                  Total
                </span>
                <span className="bg-linear-to-r from-[#F0983E] to-[#ffd08a] bg-clip-text text-3xl font-extrabold text-transparent">
                  {selectedType ? inr(total) : "₹0"}
                </span>
              </div>
            </div>

            {/* Checkout */}
            <div className="space-y-3">
              {error && (
                <p role="alert" className="text-xs text-red-400">
                  {error}
                </p>
              )}
              {!ready && (
                <p className="text-xs text-white/50">
                  Select {missing.join(", ")} to continue.
                </p>
              )}
              <ThemeBtn
                text={loading ? "Please wait..." : "Checkout"}
                type="submit"
                disabled={!ready || loading}
                url="/events/book-ticket/checkout"
                icon={<HiArrowRight className="h-3.5 w-3.5" />}
                className="w-full min-w-0! cursor-pointer rounded-xl border border-[#F0983E]/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_8px_30px_rgba(240,152,62,0.25)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <p className="text-xs text-white/50 text-center">
                {" "}
                Secure payment via Razorpay
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EventsBookTicket;
