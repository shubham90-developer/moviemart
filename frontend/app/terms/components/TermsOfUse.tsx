"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { HiArrowUpRight } from "react-icons/hi2";

const BRAND = "Moviemart";
const LAST_UPDATED = "12 November 2026";
const SUPPORT_EMAIL = "support@moviemart.com";

interface TermsSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const sections: TermsSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    paragraphs: [
      `By accessing or using ${BRAND}, including our website, apps and related services, you agree to be bound by these Terms of Use. If you do not agree, please do not use the platform.`,
      "These terms apply to all visitors, registered users and customers who browse content, book tickets or subscribe to our services.",
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility",
    paragraphs: [
      "You must be at least 18 years old, or have the consent of a parent or legal guardian, to create an account or make a purchase. By using the platform you confirm that the information you give us is accurate and complete.",
    ],
  },
  {
    id: "account",
    title: "Your Account",
    paragraphs: [
      "You are responsible for keeping your login details safe and for all activity that happens under your account.",
    ],
    bullets: [
      "Do not share your password or OTP with anyone.",
      "Tell us immediately if you notice unauthorised use of your account.",
      "We may suspend accounts that show suspicious or fraudulent activity.",
    ],
  },
  {
    id: "subscriptions",
    title: "Subscriptions & Payments",
    paragraphs: [
      "Some movies, shows and events are available only with a paid subscription or one-time purchase. Prices are shown in Indian Rupees (INR) and include applicable taxes unless stated otherwise.",
      "Subscriptions renew automatically at the end of each billing period until you cancel. You can cancel at any time and keep access until the end of the period you have already paid for.",
    ],
    bullets: [
      "Payments are processed by trusted third-party payment partners.",
      "Refunds, where applicable, follow our refund policy and the rules of the payment provider.",
    ],
  },
  {
    id: "tickets",
    title: "Tickets & Event Bookings",
    paragraphs: [
      "Event listings, timings and prices are provided by organisers and may change. A booking is confirmed only after you receive a confirmation message or ticket from us.",
      "Tickets are for personal use. Reselling or transferring tickets without permission is not allowed. If an event is cancelled or rescheduled by the organiser, refunds or alternatives will be handled as per the organiser's policy.",
    ],
  },
  {
    id: "content",
    title: "Content & Intellectual Property",
    paragraphs: [
      `All posters, trailers, text, logos, designs and software on ${BRAND} belong to us or our licensors and are protected by copyright and other laws.`,
      "You may view content for your own personal, non-commercial use. You may not copy, download, record, distribute or publicly display it without written permission.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    paragraphs: ["When using the platform, you agree not to:"],
    bullets: [
      "Break any law or infringe the rights of others.",
      "Use bots, scrapers or other automated tools to collect data or content.",
      "Attempt to bypass security, payment or access controls.",
      "Upload harmful, abusive or misleading content, including malware.",
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Links & Services",
    paragraphs: [
      "The platform may contain links to websites or services run by others, such as organisers, streaming partners or payment providers. We do not control them and are not responsible for their content or practices.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimer & Limitation of Liability",
    paragraphs: [
      'The platform is provided on an "as is" and "as available" basis. We work to keep it accurate and running smoothly, but we do not guarantee that it will always be uninterrupted or error-free.',
      "To the fullest extent permitted by law, we are not liable for indirect or consequential losses arising from your use of the platform, or for events, content and services provided by third parties.",
    ],
  },
  {
    id: "termination",
    title: "Termination",
    paragraphs: [
      "We may suspend or end your access at any time if you break these terms or misuse the platform. You can stop using the platform and close your account whenever you like.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    paragraphs: [
      "We may update these terms from time to time. The latest version will always be on this page with the date it was last updated. Continuing to use the platform after changes means you accept the new terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    paragraphs: [
      "These terms are governed by the laws of India. Any dispute will be subject to the exclusive jurisdiction of the courts located in India.",
    ],
  },
];

const pad = (i: number) => String(i + 1).padStart(2, "0");

const TermsOfUse = () => {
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
            Terms of{" "}
            <span className="bg-linear-to-r from-[#6B2D5C] to-[#F0983E] bg-clip-text text-transparent">
              Use.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Please read these terms carefully before using {BRAND}. They explain
            your rights and responsibilities when you watch, book and subscribe
            with us.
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
            <a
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
            </a>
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
                    <a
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
                    </a>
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
                  Questions about these terms?
                </h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/50">
                  Our team is happy to help. Contact us for any questions
                  regarding our terms and policies.
                </p>
              </div>

              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-1 active:scale-95"
              >
                Contact Support
                <HiArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default TermsOfUse;
