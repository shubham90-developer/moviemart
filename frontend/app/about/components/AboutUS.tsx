import ThemeBtn from "@/app/components/ThemeBtn";
import Link from "next/link";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaUser } from "react-icons/fa6";
import {
  HiArrowRight,
  HiBanknotes,
  HiBolt,
  HiFilm,
  HiGlobeAlt,
  HiPlayCircle,
  HiShieldCheck,
  HiTicket,
  HiUsers,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Data (replace the copy and numbers with your real ones)                   */
/* -------------------------------------------------------------------------- */

const GRADIENT = "bg-linear-to-r from-[#6B2D5C] to-[#F0983E]";

const STATS = [
  { value: "10K+", label: "Titles listed" },
  { value: "500+", label: "Verified vendors" },
  { value: "1M+", label: "Tickets sold" },
  { value: "50+", label: "Cities covered" },
];

const SERVICES: { icon: IconType; title: string; text: string }[] = [
  {
    icon: HiFilm,
    title: "Film Trade",
    text: "Sell, license and trade movies, web series and short films with verified buyers across India and abroad.",
  },
  {
    icon: HiTicket,
    title: "Events & Ticketing",
    text: "Host concerts, shows, plays and workshops. Easy ticketing, post-event payouts and refund protection.",
  },
  {
    icon: HiPlayCircle,
    title: "Movie Watch",
    text: "Stream your content and let viewers rent or buy it directly, while you keep full ownership.",
  },
];

const VALUES: { icon: IconType; title: string; text: string }[] = [
  {
    icon: HiShieldCheck,
    title: "Trust first",
    text: "Verified vendors and secure payments on every deal.",
  },
  {
    icon: HiBanknotes,
    title: "Fair earnings",
    text: "Transparent fees with no hidden charges.",
  },
  {
    icon: HiGlobeAlt,
    title: "Global reach",
    text: "Connect with audiences and buyers worldwide.",
  },
  {
    icon: HiBolt,
    title: "Built for speed",
    text: "Quick onboarding so you can start earning sooner.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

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

const IconTile = ({ icon: Icon }: { icon: IconType }) => (
  <span
    className={`grid size-11 shrink-0 place-items-center rounded-xl text-white ${GRADIENT}`}
  >
    <Icon size={22} />
  </span>
);

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-xl">
    <span className="size-1.5 rounded-full bg-[#F0983E]" />
    <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FFC8A2]">
      {children}
    </span>
  </span>
);

const SectionHead = ({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) => (
  <div className="mx-auto mb-10 max-w-2xl text-center">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
      {title}
    </h2>
    {text && (
      <p className="mt-3 text-sm leading-7 text-white/55 md:text-base">
        {text}
      </p>
    )}
  </div>
);

const card =
  "rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#F0983E]/40";

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

const AboutUS = () => (
  <section className="theme-color relative overflow-x-clip py-10 md:py-16">
    {/* Background: logo-gradient glows + half rings on each edge */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
    />
    <Rings className="left-0 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />
    <Rings className="right-0 top-2/3 size-72 translate-x-1/2 -translate-y-1/2 text-[#F0983E]/40 md:size-176" />

    <div className="relative space-y-16 md:space-y-24 z-10 mx-auto max-w-6xl px-2 pb-2 sm:pl-6  md:pb-14 md:pr-6 lg:pl-25 py-16">
      {/* Hero */}
      <header className="mx-auto max-w-3xl pt-6 text-center md:pt-10">
        <Eyebrow>About Movie Mart</Eyebrow>
        <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Where stories find{" "}
          <span className="bg-linear-to-r from-[#6B2D5C] to-[#F0983E] bg-clip-text text-transparent">
            their audience
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
          Movie Mart is a home for creators, producers and event organisers to
          trade films, sell tickets and stream content, all on one trusted
          platform.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ThemeBtn
            text=" Become a Vendor"
            icon={<FaUser className="h-3.5 w-3.5" />}
            url="/become-vendor"
            className="max-w-xl min-w-0! rounded-xl cursor-pointer border border-blue-400/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(0,100,255,0.2)] hover:from-blue-500 hover:to-cyan-400"
          />
          <Link
            href="/"
            className="rounded-full border border-blue-400/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Explore Movies
          </Link>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/10 bg-white/4 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`p-6 text-center md:p-8 ${i % 2 === 1 ? "border-l border-white/10" : ""} ${
              i > 1 ? "border-t border-white/10 md:border-t-0" : ""
            } ${i > 0 ? "md:border-l md:border-white/10" : ""}`}
          >
            <p className="bg-linear-to-r from-[#F0983E] to-[#FFC8A2] bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-white/50 md:text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      {/* What we do */}
      <div>
        <SectionHead
          eyebrow="What we do"
          title="Three ways to earn on Movie Mart"
          text="Pick one or combine them all. Each service is built to help you monetise your work."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className={card}>
              <IconTile icon={s.icon} />
              <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission + values */}
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Our mission</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Making entertainment fair for everyone who creates it
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/55 md:text-base">
            Independent filmmakers and organisers often struggle to reach buyers
            and audiences. We bring discovery, payments and distribution
            together, so creators can focus on the work and get paid for it.
          </p>
          <div className="mt-6 flex items-center gap-3 text-sm text-white/70">
            <HiUsers size={20} className="text-[#F0983E]" />
            Built with creators, for creators.
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.title} className={card}>
              <IconTile icon={v.icon} />
              <h3 className="mt-4 font-bold text-white">{v.title}</h3>
              <p className="mt-1 text-sm leading-6 text-white/55">{v.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className={`rounded-3xl p-px ${GRADIENT}`}>
        <div className="flex flex-col items-center gap-6 rounded-[23px] bg-[#12131a] px-6 py-10 text-center md:flex-row md:justify-between md:px-12 md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl">
              Ready to start earning?
            </h2>
            <p className="mt-2 text-sm text-white/55">
              Join Movie Mart as a vendor in a few simple steps.
            </p>
          </div>

          <ThemeBtn
            text="  Get Started"
            icon={<HiArrowRight className="h-3.5 w-3.5" />}
            url="/become-vendor"
            className="max-w-xl min-w-0! rounded-xl cursor-pointer border border-blue-400/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(0,100,255,0.2)] hover:from-blue-500 hover:to-cyan-400"
          />
        </div>
      </div>
    </div>
  </section>
);

export default AboutUS;
