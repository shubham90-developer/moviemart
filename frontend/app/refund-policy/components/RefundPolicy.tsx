"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { HiArrowUpRight } from "react-icons/hi2";

const BRAND = "Moviemart";
const LAST_UPDATED = "12 November 2026";
const SUPPORT_EMAIL = "support@moviemart.com";

interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const sections: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      `This Privacy Policy explains how ${BRAND} collects, uses and protects your personal information when you use our website, apps and related services.`,
      "By using the platform, you agree to the practices described here. If you do not agree, please stop using the platform.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    paragraphs: [
      "We collect only the information we need to run the platform:",
    ],
    bullets: [
      "Account details such as your name, email address, phone number and password.",
      "Booking and payment details such as tickets, orders and transaction status. Card and UPI details are handled by our payment partners, not stored by us.",
      "Usage data such as pages viewed, content watched, search activity and preferences.",
      "Device data such as IP address, browser type, device model and operating system.",
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    paragraphs: ["We use your information to:"],
    bullets: [
      "Create and manage your account, bookings and subscriptions.",
      "Send confirmations, tickets, receipts and service updates.",
      "Recommend movies, shows and events you may like.",
      "Prevent fraud, abuse and unauthorised access.",
      "Improve the platform and meet our legal obligations.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing of Information",
    paragraphs: [
      "We do not sell your personal information. We share it only where needed, with:",
    ],
    bullets: [
      "Event organisers and venues, to confirm your booking.",
      "Payment partners, to process your payments and refunds.",
      "Service providers who help us with hosting, analytics and support.",
      "Authorities, when required by law or to protect our rights and users.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies & Tracking",
    paragraphs: [
      "We use cookies and similar tools to keep you signed in, remember your preferences and understand how the platform is used.",
      "You can disable cookies in your browser settings, but some features may stop working properly.",
    ],
  },
  {
    id: "security",
    title: "Data Security",
    paragraphs: [
      "We use reasonable technical and organisational safeguards to protect your information from loss, misuse and unauthorised access. No system is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    id: "retention",
    title: "Data Retention",
    paragraphs: [
      "We keep your information only as long as needed for the purposes in this policy, or as required by law. When it is no longer needed, we delete or anonymise it.",
    ],
  },
  {
    id: "your-rights",
    title: "Your Rights",
    paragraphs: [
      "Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may:",
    ],
    bullets: [
      "Access the personal information we hold about you.",
      "Correct or update inaccurate information.",
      "Request deletion of your information and account.",
      "Withdraw your consent at any time.",
      "Raise a grievance with us about how your data is handled.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    paragraphs: [
      "The platform is not meant for children under 18 without the consent of a parent or legal guardian. We do not knowingly collect information from children without that consent. If you believe we have, please contact us and we will remove it.",
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Links",
    paragraphs: [
      "The platform may link to websites run by others. We are not responsible for their privacy practices, so please read their policies before sharing any information.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this policy from time to time. The latest version will always be on this page with the date it was last updated. Continuing to use the platform after changes means you accept the updated policy.",
    ],
  },
  {
    id: "contact",
    title: "Contact & Grievances",
    paragraphs: [
      `For any privacy question, request or complaint, write to us at ${SUPPORT_EMAIL}. We will respond within a reasonable time as required by law.`,
    ],
  },
];

const pad = (i: number) => String(i + 1).padStart(2, "0");

const RefundPolicy = () => {
  const [active, setActive] = useState(sections[0].id);
  const manualRef = useRef(false);

  useEffect(() => {
    const update = () => {
      if (manualRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const release = () => {
      manualRef.current = false;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", release);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", release);
    };
  }, []);

  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    manualRef.current = true;
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative theme-color pt-28 pb-16 md:pt-16 md:pb-24">
      <div className="mx-auto max-w-8xl px-2 pb-0 sm:pl-6 md:pb-14 md:pr-6 lg:pl-25">
        {/* Header */}
        <header className="mb-10 border-b border-white/10 pb-8 md:mb-14 md:pb-12">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F0983E]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFC8A2]">
              Legal & Information
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Cancellation & Refund{" "}
            <span className="bg-linear-to-r from-[#F0983E] via-[#E8638B] to-[#FFC8A2] bg-clip-text text-transparent">
              Policy.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Your privacy matters to us. This policy explains what information{" "}
            {BRAND} collects, why we collect it and how you can control it.
          </p>

          <span className="mt-7 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/45">
            Last updated: {LAST_UPDATED}
          </span>
        </header>

        {/* Mobile navigation */}
        <nav
          aria-label="Table of contents"
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-none [&::-webkit-scrollbar]:hidden lg:hidden"
        >
          {sections.map((s, i) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => goTo(e, s.id)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all ${
                active === s.id
                  ? "border-[#F0983E] bg-[#F0983E] text-white"
                  : "border-white/10 bg-white/5 text-white/65 hover:text-white"
              }`}
            >
              {pad(i)} · {s.title}
            </Link>
          ))}
        </nav>

        {/* Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] xl:gap-12">
          {/* Sticky sidebar */}
          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <nav
              aria-label="Table of contents"
              className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#111116]/90 p-4 backdrop-blur-xl scrollbar-thin [scrollbar-color:#444_transparent]"
            >
              <p className="mb-4 border-b border-white/10 px-2 pb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC8A2]">
                Navigation
              </p>

              <ul className="space-y-1">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <Link
                      href={`#${s.id}`}
                      onClick={(e) => goTo(e, s.id)}
                      aria-current={active === s.id ? "location" : undefined}
                      className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-[13px] transition-all ${
                        active === s.id
                          ? "border-[#F0983E]/20 bg-[#6B2D5C]/30 font-semibold text-white"
                          : "border-transparent text-white/50 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span
                        className={`text-[11px] font-bold ${
                          active === s.id ? "text-[#F0983E]" : "text-white/25"
                        }`}
                      >
                        {pad(i)}
                      </span>
                      <span className="min-w-0 flex-1">{s.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Content */}
          <main className="min-w-0 space-y-5 md:space-y-6">
            {sections.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-28 rounded-2xl border border-white/8 bg-[#111116]/85 p-5 transition-colors hover:border-[#F0983E]/25 sm:p-7 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#F0983E]/20 bg-linear-to-br from-[#6B2D5C]/60 to-[#F0983E]/20 text-sm font-extrabold text-[#FFC8A2]">
                    {pad(i)}
                  </div>
                  <h2 className="pt-2 text-lg font-bold leading-snug text-white sm:text-xl">
                    {s.title}
                  </h2>
                </div>

                <div className="mt-6 space-y-4 text-[13px] leading-7 text-white/60 sm:text-sm sm:leading-8">
                  {s.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>

                {s.bullets && (
                  <ul className="mt-5 space-y-3 rounded-xl border border-white/6 bg-black/20 p-4 sm:p-5">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-[13px] leading-7 text-white/65 sm:text-sm"
                      >
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#F0983E]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {/* Contact */}
            <div className="flex flex-col gap-6 rounded-2xl border border-[#F0983E]/25 bg-linear-to-br from-[#6B2D5C]/30 via-[#17121a] to-[#F0983E]/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Questions about your privacy?
                </h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/50">
                  Reach out for any request or concern about how your data is
                  handled.
                </p>
              </div>

              <Link
                href={`mailto:${SUPPORT_EMAIL}`}
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-1 active:scale-95"
              >
                Contact Support
                <HiArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default RefundPolicy;
