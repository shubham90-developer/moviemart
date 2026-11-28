"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FiGrid,
  FiUser,
  FiLogIn,
  FiLogOut,
  FiChevronRight,
} from "react-icons/fi";
import ThemeBtn from "./ThemeBtn";

import { FaAnglesRight } from "react-icons/fa6";
import { BsGear } from "react-icons/bs";

interface NavActionsProps {
  currentLocation?: string;
  isLoggedIn?: boolean;
  profileImage?: string;
  onLogout?: () => void;
}

const categories = [
  ["Action", "1.jpg", "action"],
  ["Adventure", "2.avif", "adventure"],
  ["Comedy", "3.jpg", "comedy"],
  ["Drama", "4.avif", "drama"],
  ["Horror", "5.webp", "horror"],
  ["Romance", "6.jpg", "romance"],
  ["Thriller", "7.jpg", "thriller"],
  ["Sci-Fi", "8.avif", "sci-fi"],
];

const panel =
  "relative isolate overflow-hidden rounded-2xl border border-blue-400/30 bg-gradient-to-br from-[#6B2D5C] via-[#050b1b] to-[#020611] shadow-[0_15px_50px_rgba(0,80,255,0.18)] backdrop-blur-2xl";

const NavActions = ({
  isLoggedIn = false,
  profileImage = "/img/nav-icons/1.jpg",
  onLogout,
}: NavActionsProps) => {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="flex w-full flex-col items-center gap-3 pb-5">
      {/* Categories */}
      <div
        className="group relative w-full"
        onMouseEnter={() => setCategoriesOpen(true)}
        onMouseLeave={() => setCategoriesOpen(false)}
      >
        <button
          type="button"
          aria-label="Categories"
          aria-expanded={categoriesOpen}
          onClick={() => setCategoriesOpen((v) => !v)}
          className="flex h-12 w-full items-center cursor-pointer justify-center rounded-xl text-white/70 transition hover:bg-blue-500/10 hover:text-cyan-300"
        >
          <FiGrid className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90" />
        </button>

        <div
          className={`absolute -bottom-23 left-19 z-300 w-[min(700px,calc(100vw-100px))] origin-bottom-left transition-all duration-300 ${
            categoriesOpen
              ? "visible translate-x-0 scale-100 opacity-100"
              : "invisible -translate-x-3 scale-95 opacity-0"
          }`}
        >
          <div className={`${panel} p-5 sm:p-7`}>
            {/* <CornerRings /> */}

            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[3px] text-cyan-300/60">
                    Discover
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Explore Categories
                  </h3>
                </div>

                <Link
                  href="/categories"
                  onClick={() => setCategoriesOpen(false)}
                  className="text-xs flex gap-2 items-center text-white/60 transition hover:text-cyan-300"
                >
                  View All <FaAnglesRight />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {categories.map(([title, image, slug]) => (
                  <Link
                    key={slug}
                    href={`/categories/${slug}`}
                    onClick={() => setCategoriesOpen(false)}
                    className="group/card relative h-20 overflow-hidden rounded-xl border border-blue-400/20 bg-white/5 sm:h-24"
                  >
                    <Image
                      src={`/img/category/${image}`}
                      alt={title}
                      fill
                      sizes="150px"
                      className="object-cover transition-transform duration-500 group-hover/card:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-2.5">
                      <span className="text-xs font-semibold text-white sm:text-sm">
                        {title}
                      </span>
                      <FiChevronRight className="h-4 w-4 text-cyan-300 opacity-0 transition group-hover/card:translate-x-1 group-hover/card:opacity-100" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile */}
      <div
        className="group relative w-full"
        onMouseEnter={() => setProfileOpen(true)}
        onMouseLeave={() => setProfileOpen(false)}
      >
        <button
          type="button"
          aria-label="Profile menu"
          aria-expanded={profileOpen}
          onClick={() => setProfileOpen((v) => !v)}
          className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl transition hover:bg-blue-500/10"
        >
          <div className="group relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-blue-400/50 bg-[#172033] p-0.5 shadow-[0_0_12px_rgba(59,130,246,0.12)] transition-all duration-300 group-hover:border-cyan-300 group-hover:shadow-[0_0_16px_rgba(0,150,255,0.35)]">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
                src={profileImage}
                alt="Profile"
                fill
                sizes="40px"
                quality={100}
                className="rounded-full object-cover object-center"
              />
            </div>
          </div>
        </button>

        <div
          className={`absolute bottom-0 left-16.5 z-300 w-60 origin-bottom-left transition-all duration-300 ${
            profileOpen
              ? "visible translate-x-0 scale-100 opacity-100"
              : "invisible -translate-x-3 scale-95 opacity-0"
          }`}
        >
          <div className={`${panel} p-3`}>
            {/* <CornerRings /> */}

            <div className="relative z-10">
              <div className="mb-3 flex items-center gap-3 border-b border-blue-300/15 px-1 pb-4 pt-2">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-blue-300/30">
                  <Image
                    src={profileImage}
                    alt="Profile"
                    fill
                    unoptimized
                    sizes="44px"
                    loading="lazy"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {isLoggedIn ? "My Account" : "Welcome"}
                    </p>
                    <p className="mt-1 text-xs text-white/50">
                      {isLoggedIn
                        ? "Manage your account"
                        : "Sign in to continue"}
                    </p>
                  </div>

                  <div className="group relative shrink-0">
                    <Link
                      href="/account-settings"
                      aria-label="Account Settings"
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-all duration-300 hover:bg-white/15"
                    >
                      <BsGear className="text-xl transition-transform duration-300 group-hover:rotate-45" />
                    </Link>
                  </div>
                </div>
              </div>

              {isLoggedIn ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/70 transition hover:bg-blue-500/10 hover:text-cyan-300"
                  >
                    <FiUser className="h-4 w-4" />
                    My Profile
                  </Link>

                  <ThemeBtn
                    text="Logout"
                    icon={<FiLogOut className="h-4 w-4" />}
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout?.();
                    }}
                    className="max-w-xl min-w-0! rounded-xl cursor-pointer border border-blue-400/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(0,100,255,0.2)] hover:from-blue-500 hover:to-cyan-400"
                  />
                </>
              ) : (
                <ThemeBtn
                  text="Login / Sign Up"
                  icon={<FiLogIn className="h-4 w-4 mx-1" />}
                  onClick={() => setProfileOpen(false)}
                  url="/login"
                  className="max-w-xl min-w-0! rounded-xl cursor-pointer border border-blue-400/40 bg-linear-to-r from-[#6B2D5C] to-[#F0983E] px-3 py-3 text-white shadow-[0_0_20px_rgba(0,100,255,0.2)] hover:from-blue-500 hover:to-cyan-400"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavActions;
