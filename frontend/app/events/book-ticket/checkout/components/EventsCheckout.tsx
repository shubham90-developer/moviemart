"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  HiArrowLeft,
  HiArrowRight,
  HiCalendarDays,
  HiEnvelope,
  HiLockClosed,
  HiMapPin,
  HiPhone,
  HiShieldCheck,
  HiTicket,
  HiUser,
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

export interface CheckoutOrder {
  eventName: string;
  image: string; // event banner / poster, shown in full (never cropped)
  dateTime: string; // already formatted, e.g. "Tue, 28 Jul 2026 · 11:07 AM"
  location: string; // e.g. "Mumbai"
  ticketType: string; // "Normal", "VIP"...
  quantity: number;
  unitPrice: number; // rupees
}

export interface CheckoutContact {
  name: string;
  email: string;
  phone: string;
}

const sampleOrder: CheckoutOrder = {
  eventName: "Event in Pune",
  image: "/img/events/e1.webp",
  dateTime: "Tue, 28 Jul 2026 · 11:07 AM",
  location: "Mumbai",
  ticketType: "Normal",
  quantity: 1,
  unitPrice: 100,
};

const INPUT =
  "w-full bg-transparent py-3.5 pr-4 text-sm text-white placeholder:text-white/30 outline-none disabled:cursor-not-allowed disabled:opacity-60";

const PHONE_LENGTH = 10;

/* -------------------------------------------------------------------------- */
/*  Helpers (no locale APIs, so server and client output always match)        */
/* -------------------------------------------------------------------------- */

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

const Field = ({
  label,
  required,
  optional,
  icon,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  icon: ReactNode;
  error?: string;
  hint?: string;
  children: ReactNode;
}) => (
  <label className="block">
    <span className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/65">
      {label}
      {required && <span className="text-[#F0983E]">*</span>}
      {optional && (
        <span className="font-medium text-white/35">(optional)</span>
      )}
    </span>

    <span
      className={`flex items-center gap-3 rounded-2xl border bg-white/5 pl-4 transition focus-within:border-[#F0983E]/70 focus-within:bg-white/8 ${
        error ? "border-red-400/60" : "border-white/10"
      }`}
    >
      <span className="text-white/40">{icon}</span>
      {children}
    </span>

    {error ? (
      <span role="alert" className="mt-1.5 block text-[11px] text-red-400">
        {error}
      </span>
    ) : (
      hint && (
        <span className="mt-1.5 block text-[11px] text-white/40">{hint}</span>
      )
    )}
  </label>
);

const SummaryRow = ({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) => (
  <li className="flex items-start gap-3 text-sm text-white/80">
    <span className="mt-0.5 text-[#F0983E]">{icon}</span>
    <span className="min-w-0">{children}</span>
  </li>
);

const BACK_CLASS =
  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur-sm transition hover:border-[#F0983E]/60 hover:text-white";

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

interface EventsCheckoutProps {
  order?: CheckoutOrder;
  user?: Partial<CheckoutContact>;
  /** Where Back goes. If omitted, Back returns to the previous page. */
  backHref?: string;
  onPay?: (contact: CheckoutContact, total: number) => Promise<void> | void;
}

const EventsCheckout = ({
  order = sampleOrder,
  user,
  backHref,
  onPay,
}: EventsCheckoutProps) => {
  const router = useRouter();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [errors, setErrors] = useState<Partial<CheckoutContact>>({});
  const [loading, setLoading] = useState(false);
  const [payError, setPayError] = useState("");
  const [imgFailed, setImgFailed] = useState(false);

  const total = order.unitPrice * order.quantity;

  const validate = () => {
    const next: Partial<CheckoutContact> = {};
    if (!name.trim()) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      next.email = "Enter a valid email address.";
    if (phone && phone.length !== PHONE_LENGTH)
      next.phone = `Enter a ${PHONE_LENGTH}-digit number, or leave it empty.`;
    return next;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    setPayError("");
    try {
      await onPay?.({ name: name.trim(), email: email.trim(), phone }, total);
    } catch {
      setPayError("Payment could not be started. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="theme-color relative overflow-x-clip py-26 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      <Rings className="left-0 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />

      <div className="relative mx-auto w-full max-w-5xl px-3 sm:px-6">
        {/* Back + secure tag */}
        <div className="flex items-center justify-between gap-3">
          {backHref ? (
            <Link href={backHref} className={BACK_CLASS}>
              <HiArrowLeft size={14} /> Back
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => router.back()}
              className={BACK_CLASS}
            >
              <HiArrowLeft size={14} /> Back
            </button>
          )}

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/20">
            <HiLockClosed size={14} /> Secure checkout
          </span>
        </div>

        <h1 className="mb-6 mt-5 text-2xl font-extrabold text-white md:text-3xl">
          Checkout
        </h1>

        <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:gap-8">
          {/* Order summary: ticket style (first on mobile, right on desktop) */}
          <aside className="order-first lg:order-last">
            <div className="overflow-hidden rounded-3xl bg-white/4 ring-1 ring-white/10 backdrop-blur-xl lg:sticky lg:top-24">
              {/* Event image: shown in full, no crop, no dark overlay */}
              <div className="relative bg-[#12131a]">
                {imgFailed ? (
                  <div className="grid aspect-video w-full place-items-center bg-linear-to-br from-[#6B2D5C] via-[#2a1626] to-[#F0983E]/60">
                    <HiTicket aria-hidden size={44} className="text-white/40" />
                  </div>
                ) : (
                  <Image
                    src={order.image}
                    alt={`${order.eventName} poster`}
                    width={720}
                    height={405}
                    sizes="(min-width: 1024px) 360px, 100vw"
                    priority
                    className="block h-auto w-full"
                    onError={() => setImgFailed(true)}
                  />
                )}
                <span className="absolute left-3 top-3 rounded-md bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-white shadow-lg">
                  Order summary
                </span>
              </div>

              <div className="p-5">
                <h2 className="text-lg font-bold text-white">
                  {order.eventName}
                </h2>

                <ul className="mt-4 space-y-3">
                  <SummaryRow icon={<HiCalendarDays size={18} />}>
                    {order.dateTime}
                  </SummaryRow>
                  <SummaryRow icon={<HiMapPin size={18} />}>
                    {order.location}
                  </SummaryRow>
                  <SummaryRow icon={<HiTicket size={18} />}>
                    {order.quantity} × {order.ticketType} ticket
                    {order.quantity > 1 ? "s" : ""}
                  </SummaryRow>
                </ul>

                <div className="my-5 border-t border-dashed border-white/20" />

                <div className="flex items-center justify-between text-sm text-white/60">
                  <span>
                    Tickets ({order.quantity} × {inr(order.unitPrice)})
                  </span>
                  <span className="font-semibold text-white/85">
                    {inr(total)}
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between">
                  <span className="text-sm font-semibold text-white/70">
                    Total
                  </span>
                  <span className="bg-linear-to-r from-[#F0983E] to-[#ffd08a] bg-clip-text text-3xl font-extrabold text-transparent">
                    {inr(total)}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact details */}
          <form
            onSubmit={submit}
            noValidate
            className="rounded-3xl border border-white/10 bg-[#12131a]/80 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-8"
          >
            <h2 className="flex items-center gap-3 text-lg font-bold text-white">
              <span className="h-5 w-1 rounded-full " />
              Contact details
            </h2>

            <div className="mt-6 space-y-5">
              <Field
                label="Full name"
                required
                icon={<HiUser size={18} />}
                error={errors.name}
              >
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((x) => ({ ...x, name: undefined }));
                  }}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  className={INPUT}
                />
              </Field>

              <Field
                label="Email address"
                required
                icon={<HiEnvelope size={18} />}
                error={errors.email}
                hint="Your tickets will be sent to this email."
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((x) => ({ ...x, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  className={INPUT}
                />
              </Field>

              <Field
                label="Phone number"
                optional
                icon={<HiPhone size={18} />}
                error={errors.phone}
              >
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(
                      e.target.value.replace(/\D/g, "").slice(0, PHONE_LENGTH),
                    );
                    if (errors.phone)
                      setErrors((x) => ({ ...x, phone: undefined }));
                  }}
                  placeholder="Mobile number"
                  autoComplete="tel-national"
                  aria-invalid={!!errors.phone}
                  className={INPUT}
                />
              </Field>
            </div>

            {/* Secure payment note */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-emerald-400/8 p-4 ring-1 ring-emerald-400/20">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                <HiShieldCheck size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-emerald-300">
                  Secure payment
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-white/55">
                  Your payment information is encrypted and securely processed
                  by Razorpay.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {payError && (
                <p role="alert" className="text-xs text-red-400">
                  {payError}
                </p>
              )}
              <ThemeBtn
                text={loading ? "Please wait..." : `Pay ${inr(total)}`}
                type="submit"
                disabled={loading}
                icon={<HiArrowRight className="h-3.5 w-3.5" />}
                className="w-full min-w-0! cursor-pointer rounded-xl border border-[#F0983E]/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3.5 text-white shadow-[0_8px_30px_rgba(240,152,62,0.25)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <p className="text-center text-[11px] leading-relaxed text-white/40">
                By clicking Pay, you agree to our{" "}
                <Link
                  href="/terms-of-service"
                  className="underline underline-offset-2 transition hover:text-white/70"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-2 transition hover:text-white/70"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EventsCheckout;
