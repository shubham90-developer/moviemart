import Image from "next/image";
import Link from "next/link";
import React from "react";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

const help = [
  { label: "Visit Help Center", href: "/help" },
  { label: "Share Feedback", href: "/feedback" },
];

const legal = [
  { label: "Terms Of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Vendor Policy", href: "/vendor-privacy" },
  { label: "Cancellation & Refund Policy", href: "/refund-policy" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z",
  },
  {
    label: "X",
    href: "https://x.com",
    path: "M18.2 2.3h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3H8l4.7 6.2 5.5-6.2zm-1.2 17.5h1.8L7.1 4.2H5.2l11.8 15.6z",
  },
];

const stores = [
  { label: "Get it on Google Play", href: "#", src: "/img/banner/1.webp" },
  { label: "Download on the App Store", href: "#", src: "/img/banner/2.webp" },
];

const linkClass = "text-slate-400 transition-colors hover:text-white";

const Column = ({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) => (
  <nav aria-label={title}>
    <h3 className="mb-4 text-base font-semibold text-white">{title}</h3>
    <ul className="space-y-3 text-sm">
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link href={href} className={linkClass}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b12] text-slate-400 pb-25 md:pb-0">
      <div className="mx-auto max-w-8xl px-2 pb-2 sm:pl-6 md:pb-14 md:pr-6 lg:pl-25 py-12">
        {/* Top grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <Column title="Company" links={company} />

          <div>
            <h3 className="mb-4 text-base font-semibold text-white">
              View Website in
            </h3>
            <button
              type="button"
              className="flex items-center gap-2 text-sm text-slate-300 hover:text-white"
            >
              <svg
                className="h-4 w-4 text-sky-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5L20 7" />
              </svg>
              English
            </button>
          </div>

          <Column title="Need Help?" links={help} />

          <div>
            <h3 className="mb-4 text-base font-semibold text-white">
              Connect with Us
            </h3>
            <div className="flex gap-3">
              {socials.map(({ label, href, path }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-r from-[#6B2D5C] to-[#F0983E] text-slate-300 transition hover:bg-white/15 hover:text-white"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d={path} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 text-sm">
            <p>© 2026 Moviemart. All Rights Reserved.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legal.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            {stores.map(({ label, href, src }) => (
              <Link key={label} href={href} aria-label={label}>
                <Image
                  src={src}
                  alt={label}
                  className="h-11 w-auto"
                  width={100}
                  height={100}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
