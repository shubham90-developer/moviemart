"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import React, { useState } from "react";
import { FaSave } from "react-icons/fa";

type Form = { name: string; email: string; rating: number; message: string };
type Errors = Partial<Record<keyof Form, string>>;

const initial: Form = { name: "", email: "", rating: 0, message: "" };

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-500/30";

/* ---------- Vector icons ---------- */

const Clapperboard = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
    <rect
      x="6"
      y="22"
      width="52"
      height="34"
      rx="4"
      fill="currentColor"
      opacity="0.15"
    />
    <rect
      x="6"
      y="22"
      width="52"
      height="34"
      rx="4"
      stroke="currentColor"
      strokeWidth="3"
    />
    <path
      d="M6 22 L58 12 L58 22"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M16 20 L24 30 M30 18 L38 28 M44 16 L52 26"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path d="M26 36 L40 44 L26 52 Z" fill="currentColor" />
  </svg>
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

const FilmStrip = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 400 24"
    preserveAspectRatio="none"
    className={className}
    aria-hidden
  >
    <defs>
      <pattern id="holes" width="20" height="24" patternUnits="userSpaceOnUse">
        <rect x="5" y="9" width="10" height="6" rx="1.5" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="400" height="24" fill="url(#holes)" />
  </svg>
);

const Star = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden>
    <path
      d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9L12 2.5z"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="mt-1.5 text-xs text-rose-400">{message}</p> : null;

/* ---------- Component ---------- */

const Feedback = () => {
  const [form, setForm] = useState<Form>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [hover, setHover] = useState(0);
  const [done, setDone] = useState(false);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.rating) errs.rating = "Select a rating";
    if (form.message.trim().length < 10) errs.message = "Min 10 characters";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    console.log(form); // TODO: send to your API
    setDone(true);
  };

  return (
    <section className="theme-color relative overflow-x-clip py-10 md:py-16 min-h-screen">
      {/* Background: logo-gradient glows + half rings on each edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      <Rings className="left-0 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />
      <Rings className="right-0 top-2/3 size-72 translate-x-1/2 -translate-y-1/2 text-[#F0983E]/40 md:size-176" />
      {/* Symmetric padding + mx-auto = centered at every breakpoint */}
      <div className="mx-auto w-full max-w-5xl px-4 pb-6 sm:px-6 md:pb-14">
        <div className="relative mx-auto mt-16 w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 shadow-2xl">
          <FilmStrip className="h-5 w-full text-white/15" />

          <div className="grid md:grid-cols-5">
            {/* Left: cinematic panel */}
            <div className="relative flex flex-col justify-center overflow-hidden bg-linear-to-br from-rose-600/30 via-neutral-900 to-neutral-950 p-8 md:col-span-2">
              <Clapperboard className="absolute -bottom-6 -right-6 h-44 w-44 rotate-12 text-white/5" />
              <Clapperboard className="mb-5 h-14 w-14 text-rose-500" />
              <h2 className="text-2xl font-bold text-white">
                Roll the <span className="text-rose-500">feedback</span>
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Loved a movie? Found a bug? Tell us what you think and help us
                make the next show even better.
              </p>
            </div>

            {/* Right: form / success */}
            <div className="p-8 md:col-span-3">
              {done ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 text-rose-500">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    That&apos;s a wrap!
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    Thanks, your feedback has been received.
                  </p>
                  <button
                    onClick={() => {
                      setForm(initial);
                      setDone(false);
                    }}
                    className="mt-6 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-rose-500"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <input
                        className={inputClass}
                        placeholder="Name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                      />
                      <FieldError message={errors.name} />
                    </div>
                    <div>
                      <input
                        type="email"
                        className={inputClass}
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                      />
                      <FieldError message={errors.email} />
                    </div>
                  </div>

                  <div>
                    <div
                      className="flex gap-1"
                      onMouseLeave={() => setHover(0)}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          aria-label={`${n} star`}
                          onMouseEnter={() => setHover(n)}
                          onClick={() => set("rating", n)}
                          className={`transition hover:scale-110 ${
                            n <= (hover || form.rating)
                              ? "text-amber-400"
                              : "text-white/25"
                          }`}
                        >
                          <Star filled={n <= (hover || form.rating)} />
                        </button>
                      ))}
                    </div>
                    <FieldError message={errors.rating} />
                  </div>

                  <div>
                    <textarea
                      rows={4}
                      className={inputClass}
                      placeholder="Your message"
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                    />
                    <FieldError message={errors.message} />
                  </div>

                  <ThemeBtn
                    text="Submit"
                    icon={<FaSave className="h-3.5 w-3.5" />}
                    className="w-full min-w-0! rounded-xl cursor-pointer border border-blue-400/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(0,100,255,0.2)] hover:from-blue-500 hover:to-cyan-400"
                  />
                </form>
              )}
            </div>
          </div>

          <FilmStrip className="h-5 w-full text-white/15" />
        </div>
      </div>
    </section>
  );
};

export default Feedback;
