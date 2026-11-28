"use client";

import Title from "@/app/components/Title";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaBolt,
  FaFaceLaughSquint,
  FaFire,
  FaGhost,
  FaHeart,
  FaLandmark,
  FaMagnifyingGlass,
  FaMasksTheater,
  FaMusic,
  FaRocket,
} from "react-icons/fa6";

interface Category {
  id: string;
  name: string;
  count: string;
  icon: IconType;
  gradient: string;
}

// Full class strings so Tailwind can detect them at build time.
const defaultCategories: Category[] = [
  {
    id: "action",
    name: "Action",
    count: "320 titles",
    icon: FaBolt,
    gradient: "from-red-600/80 to-orange-500/60",
  },
  {
    id: "romance",
    name: "Romance",
    count: "180 titles",
    icon: FaHeart,
    gradient: "from-pink-600/80 to-rose-400/60",
  },
  {
    id: "comedy",
    name: "Comedy",
    count: "210 titles",
    icon: FaFaceLaughSquint,
    gradient: "from-yellow-500/80 to-amber-400/60",
  },
  {
    id: "drama",
    name: "Drama",
    count: "400 titles",
    icon: FaMasksTheater,
    gradient: "from-purple-600/80 to-fuchsia-500/60",
  },
  {
    id: "thriller",
    name: "Thriller",
    count: "150 titles",
    icon: FaFire,
    gradient: "from-slate-600/80 to-zinc-400/60",
  },
  {
    id: "horror",
    name: "Horror",
    count: "90 titles",
    icon: FaGhost,
    gradient: "from-emerald-700/80 to-teal-500/60",
  },
  {
    id: "sci-fi",
    name: "Sci-Fi",
    count: "75 titles",
    icon: FaRocket,
    gradient: "from-sky-600/80 to-cyan-400/60",
  },
  {
    id: "mystery",
    name: "Mystery",
    count: "110 titles",
    icon: FaMagnifyingGlass,
    gradient: "from-indigo-600/80 to-blue-400/60",
  },
  {
    id: "historical",
    name: "Historical",
    count: "60 titles",
    icon: FaLandmark,
    gradient: "from-amber-700/80 to-yellow-600/60",
  },
  {
    id: "musical",
    name: "Musical",
    count: "45 titles",
    icon: FaMusic,
    gradient: "from-violet-600/80 to-pink-400/60",
  },
];

interface CategoriesListProps {
  categories?: Category[];
}

const CategoriesList = ({
  categories = defaultCategories,
}: CategoriesListProps) => {
  return (
    <section className="relative isolate bg-[#08090d] py-20 md:py-10">
      {/* Background: logo-gradient glows + half rings on each edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />

      <div className="mx-auto max-w-8xl px-2 pb-6 sm:pl-6 md:pb-14 md:pr-6 lg:pl-25">
        <Title
          title="Browse by Category"
          subtitle="Find something for every mood"
          watermark="CATEGORIES"
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {categories.map(({ id, name, count, icon: Icon, gradient }) => (
            <Link
              key={id}
              href={`/movies-list?category=${id}`}
              draggable={false}
              aria-label={`Browse ${name} movies`}
              className="group relative flex h-24 flex-col justify-end overflow-hidden rounded-xl border border-white/10 bg-zinc-900 p-3 outline-hidden transition duration-300 hover:-translate-y-1 hover:border-white/30 focus-visible:ring-2 focus-visible:ring-red-500 md:h-28"
            >
              {/* Colour wash */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
              />
              {/* Big faded icon */}
              <Icon
                aria-hidden="true"
                className="absolute -right-2 -top-2 size-16 rotate-12 text-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 md:size-20"
              />

              <div className="relative">
                <h3 className="text-base font-bold text-white md:text-lg">
                  {name}
                </h3>
                <p className="text-[11px] font-medium text-white/70 md:text-xs">
                  {count}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesList;
