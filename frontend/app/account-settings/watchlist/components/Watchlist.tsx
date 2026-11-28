"use client";

import type { Movie, NewOnMoviemartProps } from "@app/types/NewOnMoviemart";
import HorizontalCard from "@/app/components/HorizontalCard";
import Title from "@/app/components/Title";

const defaultItems: Movie[] = [
  {
    id: 1,
    title: "Jailer 2",
    poster: "/img/vertical-movies/2.avif",
    hoverPoster: "/img/vertical-movies/2.avif",
    badge: "TOP 10",
    year: "2026",
    rating: "U/A 13+",
    duration: "2h 32min",
    language: "Tamil",
    description:
      "Retired jailer Muthuvel Pandian returns for another high-stakes showdown.",
    genres: ["Action", "Drama", "Thriller"],
  },
  {
    id: 2,
    title: "Mardaani 3",
    poster: "/img/vertical-movies/v1.jpg",
    hoverPoster: "/img/vertical-movies/v1.jpg",
    badge: "TOP 10",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 10min",
    language: "Hindi",
    description:
      "Shivani Shivaji Roy is back on a new rescue mission against a ruthless crime network.",
    genres: ["Action", "Crime", "Thriller"],
  },
  {
    id: 3,
    title: "Vidaamuyarchi",
    poster: "/img/vertical-movies/v2.avif",
    hoverPoster: "/img/vertical-movies/v2.avif",
    badge: "TOP 10",
    year: "2025",
    rating: "U/A 13+",
    duration: "2h 30min",
    language: "Tamil",
    description:
      "A husband's road trip turns into a desperate fight when his wife goes missing.",
    genres: ["Action", "Thriller", "Drama"],
  },
  {
    id: 4,
    title: "Mercy",
    poster: "/img/vertical-movies/v3.webp",
    hoverPoster: "/img/vertical-movies/v3.webp",
    badge: "TOP 10",
    year: "2026",
    rating: "U/A 13+",
    duration: "1h 40min",
    language: "Hindi",
    description:
      "A detective has 90 minutes to prove his innocence before an AI judge decides his fate.",
    genres: ["Sci-Fi", "Thriller", "Mystery"],
  },
  {
    id: 5,
    title: "Do Deewane Seher Mein",
    poster: "/img/vertical-movies/v4.avif",
    hoverPoster: "/img/vertical-movies/v4.avif",
    badge: "",
    year: "2026",
    rating: "U/A 13+",
    duration: "2h 15min",
    language: "Hindi",
    description:
      "Two dreamers find love and courage in the chaos of a big city.",
    genres: ["Romance", "Drama"],
  },
  {
    id: 6,
    title: "King",
    poster: "/img/vertical-movies/v5.avif",
    hoverPoster: "/img/vertical-movies/v5.avif",
    badge: "TOP 10",
    year: "2026",
    rating: "A",
    duration: "2h 40min",
    language: "Hindi",
    description:
      "A battle-scarred operative returns to settle an old score in a world of crime.",
    genres: ["Action", "Thriller", "Drama"],
  },
  {
    id: 7,
    title: "Batwara 1947",
    poster: "/img/vertical-movies/v6.avif",
    hoverPoster: "/img/vertical-movies/v6.avif",
    badge: "TOP 10",
    year: "2026",
    rating: "U/A 16+",
    duration: "2h 45min",
    language: "Hindi",
    description:
      "A family's story of survival and loss against the backdrop of the 1947 Partition.",
    genres: ["Drama", "Historical", "Period"],
  },
];

const Watchlist = ({
  items = defaultItems,
  onItemClick,
}: NewOnMoviemartProps) => {
  return (
    <section className="theme-color min-h-screen py-20 md:py-10">
      {/* Background: logo-gradient glows + half rings on each edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_10%_0%,rgba(107,45,92,0.45),transparent),radial-gradient(50rem_28rem_at_90%_100%,rgba(240,152,62,0.25),transparent)]"
      />
      <div className="mx-auto max-w-8xl px-2 pb-2 sm:pl-6 md:pb-14 md:pr-6 lg:pl-25">
        <Title
          title="My Watchlist"
          subtitle="Discover the latest movies and shows"
          watermark="Watchlist"
        />

        {/* Grid: 2 columns on mobile, 4 on tablet, 6 on desktop */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 xl:grid-cols-6">
          {items.map((item) => (
            <div key={item.id} className="min-w-0 *:w-full!">
              <HorizontalCard item={item} onClick={onItemClick} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Watchlist;
