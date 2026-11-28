"use client";

import ThemeBtn from "@/app/components/ThemeBtn";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  HiArrowLeft,
  HiArrowRight,
  HiCamera,
  HiCheck,
  HiEnvelope,
  HiUser,
  HiXMark,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const GRADIENT = "bg-linear-to-r from-[#6B2D5C] to-[#F0983E]";

const INPUT =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#F0983E]/70 focus:bg-white/8 disabled:cursor-not-allowed disabled:opacity-60";

const THEME_BTN =
  "w-full min-w-0! cursor-pointer rounded-xl border border-[#F0983E]/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_8px_30px_rgba(240,152,62,0.25)] hover:brightness-110";

const MIN_PHONE = 6;
const MAX_IMAGE_MB = 5;

const PERMISSIONS = [
  { label: "Name", editable: true },
  { label: "Phone", editable: true },
  { label: "Profile Image", editable: true },
  { label: "Password", editable: true },
  { label: "Email (login method)", editable: false },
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

const Field = ({
  label,
  note,
  hint,
  children,
}: {
  label: string;
  note?: string;
  hint?: string;
  children: ReactNode;
}) => (
  <label className="block space-y-2">
    <span className="flex items-center gap-2 text-xs font-semibold text-white/60">
      {label}
      {note && (
        <span className="text-[11px] font-medium text-[#F0983E]">{note}</span>
      )}
    </span>
    {children}
    {hint && <span className="block text-[11px] text-white/40">{hint}</span>}
  </label>
);

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

interface EditProfileProps {
  user?: {
    name: string;
    phone: string;
    email: string;
    avatar?: string;
  };
  onSave?: (data: { name: string; phone: string; avatar: File | null }) => void;
}

const EditProfile = ({
  user = { name: "Niraj", phone: "9322364915", email: "niraj@gmail.com" },
  onSave,
}: EditProfileProps) => {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | undefined>(user.avatar);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Free the temporary preview URL when it changes or on unmount.
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const onPickImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setError(`Image must be smaller than ${MAX_IMAGE_MB} MB.`);
      return;
    }

    setError("");
    setAvatarFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const canSave = name.trim() !== "" && phone.length >= MIN_PHONE;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    setError("");
    onSave?.({ name: name.trim(), phone, avatar: avatarFile });
  };

  return (
    <section className="theme-color relative overflow-x-clip py-26 md:py-16">
      {/* Background: logo-gradient glows + half rings on each edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      <Rings className="left-0 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 text-[#6B2D5C]/70 md:size-176" />
      <Rings className="right-0 top-2/3 size-72 translate-x-1/2 -translate-y-1/2 text-[#F0983E]/40 md:size-176" />

      <div className="relative mx-auto w-full max-w-xl px-3 sm:px-6">
        <form
          onSubmit={submit}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/4 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          {/* Top: back + avatar */}
          <div className="relative border-b border-white/10 bg-linear-to-br from-[#6B2D5C]/45 via-transparent to-[#F0983E]/10 px-6 pb-7 pt-5">
            <Rings className="-right-16 -top-16 size-56 text-white/10" />

            <Link
              href="/account-settings"
              className="relative inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 transition hover:text-white"
            >
              <HiArrowLeft size={14} /> Back
            </Link>

            <div className="relative mt-2 flex flex-col items-center">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-label="Change profile photo"
                className="relative cursor-pointer"
              >
                <span className={`block rounded-full p-0.5 ${GRADIENT}`}>
                  <span className="grid size-28 place-items-center overflow-hidden rounded-full bg-[#12131a] text-white/70">
                    {preview ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={preview}
                        alt="Profile"
                        className="size-full object-cover"
                      />
                    ) : (
                      <HiUser size={48} />
                    )}
                  </span>
                </span>

                <span
                  className={`absolute -bottom-1 -right-1 grid size-9 place-items-center rounded-full border-2 border-[#12131a] text-white ${GRADIENT}`}
                >
                  <HiCamera size={16} />
                </span>
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={onPickImage}
                className="hidden"
              />

              <p className="mt-4 text-xs text-white/50">Tap to change photo</p>
            </div>
          </div>

          {/* Fields */}
          <div className="space-y-5 p-6">
            <Field label="Full Name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className={INPUT}
              />
            </Field>

            <Field label="Phone Number">
              <input
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="Mobile number"
                autoComplete="tel-national"
                className={INPUT}
              />
            </Field>

            <Field
              label="Email Address"
              note="(Primary - Cannot change)"
              hint="Email is your login method and cannot be changed"
            >
              <input
                type="email"
                value={user.email}
                disabled
                readOnly
                className={INPUT}
              />
            </Field>

            {/* Account type */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold text-white/60">
                Account Type
              </p>

              <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-white">
                <span className="grid size-6 place-items-center rounded-md bg-blue-500/20 text-blue-300">
                  <HiEnvelope size={14} />
                </span>
                Email &amp; Password
              </div>

              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px]">
                {PERMISSIONS.map((p) => (
                  <li
                    key={p.label}
                    className={`flex items-center gap-1 ${
                      p.editable ? "text-emerald-300/80" : "text-red-300/80"
                    }`}
                  >
                    {p.editable ? <HiCheck size={12} /> : <HiXMark size={12} />}
                    {p.label}
                  </li>
                ))}
              </ul>
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-400">
                {error}
              </p>
            )}

            <ThemeBtn
              text="Save Changes"
              type="submit"
              disabled={!canSave}
              icon={<HiArrowRight className="h-3.5 w-3.5" />}
              className={THEME_BTN}
            />
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditProfile;
