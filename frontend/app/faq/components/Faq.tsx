"use client";

import React, { useState } from "react";
import { HiPlus, HiMinus, HiArrowUpRight } from "react-icons/hi2";
import ThemeBtn from "@app/components/ThemeBtn";
import Link from "next/link";

const faqs = [
  {
    id: 1,
    question: "What is Moviemart?",
    answer:
      "Lagna.com is an entertainment and event discovery platform where you can explore upcoming events, movie screenings, fashion shows, conferences, award ceremonies and more.",
  },
  {
    id: 2,
    question: "How can I discover upcoming events?",
    answer:
      "Browse our events section, explore different categories, and find exciting experiences based on your interests.",
  },
  {
    id: 3,
    question: "How do I register for an event?",
    answer:
      "Open your preferred event, check the event details and follow the registration or booking instructions available on its page.",
  },
  {
    id: 4,
    question: "Can I organize or promote my own event?",
    answer:
      "Yes! You can get in touch with our team to explore event listing, sponsorship and promotional opportunities.",
  },
  {
    id: 5,
    question: "How can I contact customer support?",
    answer:
      "You can contact our support team at support@lagna.com for assistance with events, registrations or general queries.",
  },
  {
    id: 6,
    question: "Can I update or cancel my event registration?",
    answer:
      "Registration changes and cancellations depend on the individual event's policies. Please check the event details or contact the event organizer.",
  },
];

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

const Faq = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(1);

  return (
    <section className="theme-color relative overflow-x-clip px-4 py-26 text-white sm:px-6 lg:px-10 lg:py-24">
      {/* Background: logo-gradient glows + half rings on each edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      <Rings className="left-0 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#6B2D5C]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#F0983E]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-2 pb-2 sm:pl-6   md:pb-14 md:pr-6 lg:pl-25">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F0983E]/20 bg-[#F0983E]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#F0983E]">
            <span className="size-1.5 rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E]" />
            Got Questions?
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Frequently Asked{" "}
            <span className="bg-linear-to-r from-[#6B2D5C] to-[#F0983E] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
            Everything you need to know about discovering events and experiences
            with Moviemart
          </p>
        </div>

        {/* FAQ Layout */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          {/* Left Info */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#191326] via-[#11111a] to-[#0d0e15] p-7 sm:p-9">
            <div className="absolute -right-12 -top-12 size-44 rounded-full bg-[#F0983E]/10 blur-3xl" />

            <div className="relative">
              <div className="mb-8 flex size-14 items-center justify-center rounded-2xl border border-[#F0983E]/20 bg-[#F0983E]/10 text-2xl font-bold">
                <span className="bg-linear-to-r from-[#6B2D5C] to-[#F0983E] bg-clip-text text-transparent">
                  ?
                </span>
              </div>

              <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                Still have
                <br />
                questions?
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/50">
                Can&apos;t find the answer you&apos;re looking for? Our team is
                always happy to help you.
              </p>

              <ThemeBtn
                text=" Contact Support"
                icon={<HiArrowUpRight size={18} />}
                url="mailto:support@moviemart.com"
                className="max-w-xl min-w-0! rounded-xl mt-5 cursor-pointer border border-[#F0983E]/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(240,152,62,0.2)] hover:opacity-90"
              />

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30">
                  Email us anytime
                </p>
                <Link
                  href="mailto:support@moviemart.com"
                  className="mt-2 inline-block text-sm font-semibold text-[#F0983E] transition hover:text-[#f5b06b]"
                >
                  support@moviemart.com
                </Link>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#F0983E]/30 bg-linear-to-br from-[#1a1425] to-[#11111a] shadow-[0_8px_30px_rgba(240,152,62,0.07)]"
                      : "border-white/8 bg-white/2.5 hover:border-white/20 hover:bg-white/4"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`hidden text-xs font-bold sm:block ${
                          isOpen ? "text-[#F0983E]" : "text-white/25"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`text-sm font-semibold leading-6 sm:text-base ${
                          isOpen ? "text-white" : "text-white/75"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-[#F0983E] bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-white"
                          : "border-white/10 bg-white/5 text-white/60"
                      }`}
                    >
                      {isOpen ? <HiMinus size={16} /> : <HiPlus size={16} />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-white/6 px-5 pb-6 pt-4 text-sm leading-7 text-white/50 sm:px-6 sm:pl-14">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
