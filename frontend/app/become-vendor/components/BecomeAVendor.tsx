"use client";

import { useState, type ReactNode } from "react";
import {
  HiArrowLeft,
  HiArrowRight,
  HiCheck,
  HiFilm,
  HiPlayCircle,
  HiTicket,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const STEPS = ["Vendor Info", "Select Services", "Review"];

const GRADIENT = "bg-linear-to-r from-[#6B2D5C] to-[#F0983E]";
const INPUT =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#F0983E]/70 focus:bg-white/8";

const PLANS = [
  {
    id: "creator",
    name: "Creator Plan",
    price: 999,
    term: "3 months",
    popular: false,
  },
  {
    id: "studio",
    name: "Production Studio Plan",
    price: 2499,
    term: "1 year",
    popular: true,
  },
  {
    id: "international",
    name: "International Plan",
    price: 8934,
    term: "1 year",
    popular: false,
  },
];

const SERVICES = [
  {
    id: "film",
    title: "Film Trade",
    badge: "Premium Trading Access",
    icon: HiFilm,
    desc: "Sell, license and trade movies, web series or short films with verified buyers across India and abroad.",
    features: ["Secure deals", "Verified buyers", "Global reach"],
  },
  {
    id: "events",
    title: "Events",
    badge: "No Upfront Cost",
    icon: HiTicket,
    desc: "Host events, concerts, shows, plays and workshops and reach the right audience instantly. Fee is deducted only after a successful ticket sale.",
    features: ["Easy ticketing", "Post-event payouts", "Refund protection"],
  },
  {
    id: "watch",
    title: "Movie Watch",
    badge: "No Upfront Cost",
    icon: HiPlayCircle,
    desc: "Upload and stream your movies or web series and let viewers rent or purchase directly on MovieMart.",
    features: [
      "You keep ownership",
      "Transparent earnings",
      "Secure streaming",
    ],
  },
] as const;

type ServiceId = (typeof SERVICES)[number]["id"];

const initial = {
  name: "",
  business: "",
  gst: "",
  email: "",
  phone: "",
  password: "",
  confirm: "",
  country: "India",
  address: "",
};
type Form = typeof initial;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

// Section background: concentric rings, coloured through `currentColor`.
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

// Card shell: 1px gradient border and glow when active.
const Frame = ({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) => (
  <span
    className={`block rounded-2xl p-px transition-all duration-300 ${
      active
        ? `${GRADIENT} shadow-[0_10px_40px_rgba(240,152,62,0.18)]`
        : "bg-white/10 hover:bg-white/20"
    }`}
  >
    <span className="relative block h-full overflow-hidden rounded-[15px] bg-[#12131a]">
      {active && (
        <span className="pointer-events-none absolute -left-10 -top-10 size-40 rounded-full bg-[#6B2D5C]/30 blur-3xl" />
      )}
      {children}
    </span>
  </span>
);

interface FieldProps {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

const Field = ({ label, required, className = "", children }: FieldProps) => (
  <label className={`block space-y-1.5 ${className}`}>
    <span className="text-xs font-semibold text-white/60">
      {label}
      {required && <span className="text-[#F0983E]"> *</span>}
    </span>
    {children}
  </label>
);

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between gap-4 text-sm">
    <span className="text-white/50">{label}</span>
    <span className="text-right font-medium text-white">{value}</span>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

interface BecomeAVendorProps {
  onSubmit?: (data: {
    form: Form;
    services: ServiceId[];
    plan?: string;
    government: boolean;
  }) => void;
}

const BecomeAVendor = ({ onSubmit }: BecomeAVendorProps) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(initial);
  const [showPassword, setShowPassword] = useState(false);
  const [services, setServices] = useState<ServiceId[]>([]);
  const [planId, setPlanId] = useState("");
  const [government, setGovernment] = useState(false);
  const [done, setDone] = useState(false);

  const bind = (key: keyof Form) => ({
    value: form[key],
    onChange: (e: { target: { value: string } }) =>
      setForm({ ...form, [key]: e.target.value }),
    className: INPUT,
  });

  const toggleService = (id: ServiceId) =>
    setServices((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id],
    );

  const selected = SERVICES.filter((s) => services.includes(s.id));
  const plan = PLANS.find((p) => p.id === planId);
  const eventFee = government ? 10 : 25;
  const total = services.includes("film") ? (plan?.price ?? 0) : 0;
  const passwordsMatch = form.password === form.confirm;

  const stats: Record<ServiceId, [string, string]> = {
    film: ["Starting at", inr(PLANS[0].price)],
    events: ["Platform fee", `${eventFee}%`],
    watch: ["You earn", "50%"],
  };

  const priceOf = (id: ServiceId) =>
    id === "film"
      ? inr(plan?.price ?? 0)
      : id === "events"
        ? `Free (${eventFee}% fee)`
        : "Free (50% share)";

  const submit = () => {
    onSubmit?.({ form, services, plan: plan?.id, government });
    setDone(true);
  };

  return (
    <section className="theme-color relative py-20 md:py-16 overflow-x-clip">
      {/* Background: logo-gradient glows + centered rings, behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      {/* Half ring on the left edge */}
      <Rings className="left-0 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />

      {/* Half ring on the right edge */}
      <Rings className="right-0 top-1/2 size-72 translate-x-1/2 -translate-y-1/2 text-[#F0983E]/40 md:size-176" />

      <div className="relative mx-auto w-full max-w-3xl px-3 sm:px-6">
        {/* Centered heading */}
        {/* Header */}
        <header className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          {/* Eyebrow */}
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-xl">
            <span className="size-1.5 rounded-full bg-[#F0983E]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FFC8A2]">
              Start Earning on Movie Mart
            </span>
          </span>

          {/* Heading: gradient on its own line, so no spacing issues */}
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Become a
            <span className="block bg-linear-to-r from-[#F0983E] via-[#E8638B] to-[#FFC8A2] bg-clip-text pb-1 text-transparent">
              Movie Mart Vendor
            </span>
          </h1>

          {/* One subtitle instead of two */}
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
            Join creators, producers and event organisers who earn by trading
            films, selling tickets and streaming content on a trusted platform.
          </p>
        </header>

        <div className="rounded-3xl border border-white/10 bg-white/4 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-8">
          {done ? (
            <div className="py-10 text-center">
              <span
                className={`mx-auto grid size-14 place-items-center rounded-full text-white ${GRADIENT}`}
              >
                <HiCheck size={28} />
              </span>
              <h2 className="mt-4 text-xl font-bold text-white">
                Application submitted
              </h2>
              <p className="mt-1 text-sm text-white/50">
                You&rsquo;ll receive a confirmation email shortly.
              </p>
            </div>
          ) : (
            <>
              {/* Stepper */}
              <ol className="mb-8 flex items-center">
                {STEPS.map((label, i) => (
                  <li
                    key={label}
                    className={`flex items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        i <= step
                          ? `${GRADIENT} text-white`
                          : "border border-white/15 text-white/40"
                      }`}
                    >
                      {i < step ? <HiCheck size={16} /> : i + 1}
                    </span>
                    <span
                      className={`ml-2 hidden text-sm font-semibold sm:block ${
                        i <= step ? "text-white" : "text-white/40"
                      }`}
                    >
                      {label}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span
                        className={`mx-3 h-px flex-1 ${i < step ? "bg-[#F0983E]" : "bg-white/10"}`}
                      />
                    )}
                  </li>
                ))}
              </ol>

              <h2 className="text-lg font-bold text-white">{STEPS[step]}</h2>
              <p className="mb-5 mt-1 text-sm text-white/50">
                {
                  [
                    "Tell us about yourself and your business.",
                    "Choose one or more services to offer on MovieMart.",
                    "Check your details before submitting.",
                  ][step]
                }
              </p>

              {/* Step 1: Vendor info */}
              {step === 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full Name" required>
                    <input {...bind("name")} placeholder="Your name" />
                  </Field>
                  <Field label="Business Name" required>
                    <input
                      {...bind("business")}
                      placeholder="Company or studio"
                    />
                  </Field>
                  <Field label="Email Address" required>
                    <input
                      {...bind("email")}
                      type="email"
                      placeholder="you@example.com"
                    />
                  </Field>
                  <Field label="Phone Number" required>
                    <input
                      {...bind("phone")}
                      type="tel"
                      placeholder="10-digit number"
                    />
                  </Field>
                  <Field label="GST Number">
                    <input
                      {...bind("gst")}
                      placeholder="e.g. 27ABCDE1234F1Z5"
                    />
                  </Field>
                  <Field label="Country" required>
                    <select {...bind("country")}>
                      <option className="bg-[#12131a]">India</option>
                    </select>
                  </Field>
                  <Field label="Panel Password" required>
                    <div className="relative">
                      <input
                        {...bind("password")}
                        type={showPassword ? "text" : "password"}
                        placeholder="Min. 8 characters"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs text-white/50 hover:text-white"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </Field>
                  <Field label="Confirm Password" required>
                    <input
                      {...bind("confirm")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Repeat password"
                    />
                    {form.confirm && (
                      <span
                        className={`text-xs ${passwordsMatch ? "text-emerald-400" : "text-red-400"}`}
                      >
                        {passwordsMatch
                          ? "✓ Passwords match"
                          : "Passwords don't match"}
                      </span>
                    )}
                  </Field>
                  <Field
                    label="Full Address"
                    required
                    className="md:col-span-2"
                  >
                    <textarea
                      {...bind("address")}
                      rows={3}
                      placeholder="Street, city, state, pincode"
                    />
                  </Field>
                </div>
              )}

              {/* Step 2: Services */}
              {step === 1 && (
                <div className="space-y-4">
                  {SERVICES.map((s) => {
                    const on = services.includes(s.id);
                    const Icon = s.icon;
                    const [statLabel, statValue] = stats[s.id];

                    return (
                      <Frame key={s.id} active={on}>
                        <button
                          type="button"
                          onClick={() => toggleService(s.id)}
                          aria-pressed={on}
                          className="relative flex w-full cursor-pointer items-start gap-4 p-4 text-left md:p-5"
                        >
                          <span
                            className={`grid size-11 shrink-0 place-items-center rounded-xl text-white transition-colors ${
                              on ? GRADIENT : "bg-white/8"
                            }`}
                          >
                            <Icon size={22} />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-white">
                                {s.title}
                              </span>
                              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#F0983E]">
                                {s.badge}
                              </span>
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-white/50 md:text-sm">
                              {s.desc}
                            </span>
                            <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                              {s.features.map((f) => (
                                <span
                                  key={f}
                                  className="flex items-center gap-1 text-[11px] text-white/60"
                                >
                                  <HiCheck
                                    size={12}
                                    className="text-[#F0983E]"
                                  />
                                  {f}
                                </span>
                              ))}
                            </span>
                          </span>

                          <span className="hidden shrink-0 text-right sm:block">
                            <span className="block text-[10px] uppercase tracking-wider text-white/40">
                              {statLabel}
                            </span>
                            <span className="block text-lg font-bold text-white">
                              {statValue}
                            </span>
                          </span>

                          <span
                            className={`grid size-6 shrink-0 place-items-center rounded-full border text-white transition-colors ${
                              on
                                ? `${GRADIENT} border-transparent`
                                : "border-white/25"
                            }`}
                          >
                            {on && <HiCheck size={14} />}
                          </span>
                        </button>

                        {/* Film Trade: package picker */}
                        {on && s.id === "film" && (
                          <span className="relative block border-t border-white/10 p-4 md:p-5">
                            <span className="mb-3 block text-xs font-semibold text-white/60">
                              Choose a package
                            </span>
                            <span className="grid gap-3 sm:grid-cols-3">
                              {PLANS.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => setPlanId(p.id)}
                                  aria-pressed={planId === p.id}
                                  className="cursor-pointer text-left"
                                >
                                  <Frame active={planId === p.id}>
                                    <span className="relative block p-4">
                                      <span className="mb-2 block h-5">
                                        {p.popular && (
                                          <span
                                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${GRADIENT}`}
                                          >
                                            Most Popular
                                          </span>
                                        )}
                                      </span>
                                      <span className="block text-xs text-white/60">
                                        {p.name}
                                      </span>
                                      <span className="mt-1 block text-2xl font-bold text-white">
                                        {inr(p.price)}
                                      </span>
                                      <span className="block text-[11px] text-white/40">
                                        for {p.term}
                                      </span>
                                    </span>
                                  </Frame>
                                </button>
                              ))}
                            </span>
                          </span>
                        )}

                        {/* Events: government toggle */}
                        {on && s.id === "events" && (
                          <label className="relative flex cursor-pointer items-start gap-3 border-t border-white/10 p-4 text-xs text-white/60 md:p-5">
                            <input
                              type="checkbox"
                              checked={government}
                              onChange={(e) => setGovernment(e.target.checked)}
                              className="mt-0.5 size-4 accent-[#F0983E]"
                            />
                            <span>
                              <b className="text-sm text-white">
                                This is a Government Event
                              </b>
                              <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                                Fixed 10% fee
                              </span>
                              <span className="mt-1 block">
                                Government-sponsored events, cultural festivals
                                and public programs qualify for a fixed 10%
                                platform fee.
                              </span>
                            </span>
                          </label>
                        )}
                      </Frame>
                    );
                  })}

                  {/* Summary */}
                  <div className="space-y-2 rounded-2xl border border-white/10 bg-white/4 p-4 md:p-5">
                    <h3 className="mb-1 text-sm font-bold text-white">
                      Summary of selected services
                    </h3>
                    {selected.length === 0 && (
                      <p className="text-sm text-white/40">
                        No service selected yet.
                      </p>
                    )}
                    {selected.map((s) => (
                      <Row key={s.id} label={s.title} value={priceOf(s.id)} />
                    ))}
                    <div className="mt-4! flex items-center justify-between border-t border-white/10 pt-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Total due now
                        </p>
                        <p className="text-[11px] text-white/40">
                          Secure payment · No hidden charges · Cancel anytime
                        </p>
                      </div>
                      <span className="text-2xl font-bold text-[#F0983E]">
                        {inr(total)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2 rounded-2xl border border-white/10 bg-white/4 p-4">
                    <h3 className="mb-1 text-sm font-bold text-white">
                      Vendor Information
                    </h3>
                    <Row label="Name" value={form.name} />
                    <Row label="Business" value={form.business} />
                    <Row label="Email" value={form.email} />
                    <Row label="Phone" value={form.phone} />
                    <Row label="Country" value={form.country} />
                    <Row label="GST" value={form.gst || "N/A"} />
                    <Row label="Address" value={form.address} />
                  </div>

                  <div className="space-y-2 rounded-2xl border border-white/10 bg-white/4 p-4">
                    <h3 className="mb-1 text-sm font-bold text-white">
                      Selected Services
                    </h3>
                    {selected.map((s) => (
                      <Row
                        key={s.id}
                        label={
                          s.id === "film" && plan
                            ? `${s.title} (${plan.name})`
                            : s.title
                        }
                        value={priceOf(s.id)}
                      />
                    ))}
                  </div>

                  <div
                    className={`flex items-center justify-between rounded-2xl p-4 text-white ${GRADIENT}`}
                  >
                    <span className="font-bold">Total Payment</span>
                    <span className="text-xl font-bold">{inr(total)}</span>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <HiArrowLeft size={16} /> Previous
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => (step < 2 ? setStep(step + 1) : submit())}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(240,152,62,0.25)] transition hover:brightness-110 ${GRADIENT}`}
                >
                  {step < 2
                    ? "Next"
                    : total > 0
                      ? `Pay ${inr(total)} & Submit`
                      : "Submit"}
                  <HiArrowRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default BecomeAVendor;
