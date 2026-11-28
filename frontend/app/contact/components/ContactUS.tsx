import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  HiArrowRight,
  HiBriefcase,
  HiChatBubbleLeftRight,
  HiCheck,
  HiClock,
  HiEnvelope,
  HiLifebuoy,
  HiMapPin,
  HiPhone,
  HiScale,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const GRADIENT = "bg-linear-to-r from-[#6B2D5C] to-[#F0983E]";

const EMAIL = "info@moviemart.org";
const PHONE = "+91 99209 81880";
const PHONE_HREF = "tel:+919920981880";

const mailto = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const COMPANY = "ARIGC TECH PRIVATE LIMITED";
const ADDRESS = [
  "Flat No. 201, 2nd Floor",
  "Oshiwara MHADA Complex",
  "Jogeshwari West",
  "Mumbai – 400102",
  "Maharashtra, India",
];

const HOURS = [
  { day: "Monday to Saturday", time: "10:00 AM – 7:00 PM" },
  { day: "Sunday & Public Holidays", time: "Closed" },
];

const QUICK: { icon: IconType; label: string; value: string; href: string }[] =
  [
    {
      icon: HiEnvelope,
      label: "Email us",
      value: EMAIL,
      href: `mailto:${EMAIL}`,
    },
    {
      icon: HiPhone,
      label: "Customer support",
      value: PHONE,
      href: PHONE_HREF,
    },
    {
      icon: HiClock,
      label: "Support hours",
      value: "Mon – Sat, 10 AM – 7 PM",
      href: "#hours",
    },
  ];

const ENQUIRIES: {
  icon: IconType;
  title: string;
  text: string;
  list?: string[];
  action: { label: string; href: string };
}[] = [
  {
    icon: HiBriefcase,
    title: "Business & Partnership",
    text: "Content partnerships, movie trading, event listings or business collaborations.",
    action: {
      label: "Email our team",
      href: mailto("Business / Partnership Enquiry"),
    },
  },
  {
    icon: HiLifebuoy,
    title: "Customer Support",
    text: "Our support team can help you with:",
    list: [
      "Account & login issues",
      "Ticket booking & refunds",
      "Subscription or payment queries",
      "Content streaming issues",
    ],
    action: { label: `Call ${PHONE}`, href: PHONE_HREF },
  },
  {
    icon: HiScale,
    title: "Legal & Policy",
    text: "Legal notices, copyright claims or policy-related queries.",
    action: {
      label: "Email legal team",
      href: mailto("Legal / Policy Enquiry"),
    },
  },
  {
    icon: HiChatBubbleLeftRight,
    title: "Feedback & Suggestions",
    text: "We value your feedback. Tell us how we can improve our platform and services.",
    action: { label: "Share feedback", href: "/feedback" },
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

const card =
  "rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#F0983E]/40";

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

const ContactUS = () => (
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
        <Eyebrow>Contact Movie Mart</Eyebrow>
        <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Contact{" "}
          <span className="bg-linear-to-r from-[#6B2D5C] to-[#F0983E] bg-clip-text text-transparent">
            Us
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
          We&rsquo;re here to help you with any questions, support needs or
          business enquiries related to Movie Mart. Whether you are a viewer,
          content partner, event organiser or movie trader, our team is ready to
          assist you.
        </p>
      </header>

      {/* Quick contact */}
      <div className="grid gap-4 md:grid-cols-3">
        {QUICK.map((q) => (
          <a
            key={q.label}
            href={q.href}
            className={`${card} flex items-center gap-4`}
          >
            <IconTile icon={q.icon} />
            <span className="min-w-0">
              <span className="block text-xs text-white/50">{q.label}</span>
              <span className="block truncate font-semibold text-white">
                {q.value}
              </span>
            </span>
          </a>
        ))}
      </div>

      {/* Enquiry types */}
      <div className="grid gap-4 md:grid-cols-2">
        {ENQUIRIES.map((e) => (
          <div key={e.title} className={`${card} flex flex-col`}>
            <div className="flex items-center gap-4">
              <IconTile icon={e.icon} />
              <h2 className="text-lg font-bold text-white">{e.title}</h2>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/55">{e.text}</p>

            {e.list && (
              <ul className="mt-3 space-y-2">
                {e.list.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <HiCheck size={14} className="shrink-0 text-[#F0983E]" />
                    {item}
                  </li>
                ))}
              </ul>
            )}

            <a
              href={e.action.href}
              className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[#F0983E] transition hover:gap-3 hover:text-[#FFC8A2]"
            >
              {e.action.label} <HiArrowRight size={16} />
            </a>
          </div>
        ))}
      </div>

      {/* Company + hours */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className={card}>
          <div className="flex items-center gap-4">
            <IconTile icon={HiMapPin} />
            <div>
              <p className="text-xs text-white/50">Registered office</p>
              <h2 className="font-bold text-white">{COMPANY}</h2>
            </div>
          </div>
          <address className="mt-4 space-y-0.5 text-sm not-italic leading-6 text-white/60">
            {ADDRESS.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
        </div>

        <div id="hours" className={card}>
          <div className="flex items-center gap-4">
            <IconTile icon={HiClock} />
            <h2 className="font-bold text-white">Support hours</h2>
          </div>
          <dl className="mt-4 divide-y divide-white/10 text-sm">
            {HOURS.map((h) => (
              <div
                key={h.day}
                className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <dt className="text-white/60">{h.day}</dt>
                <dd className="font-semibold text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Brand banner */}
      <div className={`rounded-3xl p-px ${GRADIENT}`}>
        <div className="rounded-[23px] bg-[#12131a] px-6 py-10 text-center">
          <p className="text-2xl font-extrabold text-white md:text-3xl">
            Movie Mart
          </p>
          <p className="mt-2 bg-linear-to-r from-[#F0983E] to-[#FFC8A2] bg-clip-text text-sm font-semibold tracking-wide text-transparent md:text-base">
            Trade. Watch. Experience Entertainment.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default ContactUS;
