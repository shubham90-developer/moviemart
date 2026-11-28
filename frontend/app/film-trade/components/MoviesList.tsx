"use client";

import dynamic from "next/dynamic";
import type { Movie, NewOnMoviemartProps } from "@app/types/NewOnMoviemart";
import Title from "@/app/components/Title";

const VerticalCard = dynamic(() => import("@app/components/VerticalCard"));

/* -------------------------------------------------------------------------- */
/*  Placeholder data                                                          */
/* -------------------------------------------------------------------------- */

const defaultItems: Movie[] = [
  {
    id: 1,
    title: "Jailer 2",
    poster: "/img/vertical-movies/11.jpg",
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
    poster: "/img/vertical-movies/2.jpg",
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
    poster: "/img/vertical-movies/3.jpg",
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
    poster: "/img/vertical-movies/4.webp",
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
    poster: "/img/vertical-movies/5.jpg",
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
    poster: "/img/vertical-movies/6.png",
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
    poster: "/img/vertical-movies/7.avif",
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
  {
    id: 8,
    title: "Jailer 2",
    poster: "/img/vertical-movies/11.jpg",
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
    id: 9,
    title: "Mardaani 3",
    poster: "/img/vertical-movies/2.jpg",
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
    id: 10,
    title: "Vidaamuyarchi",
    poster: "/img/vertical-movies/3.jpg",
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
    id: 11,
    title: "Mercy",
    poster: "/img/vertical-movies/4.webp",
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
    id: 12,
    title: "Do Deewane Seher Mein",
    poster: "/img/vertical-movies/5.jpg",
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
    id: 13,
    title: "King",
    poster: "/img/vertical-movies/6.png",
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
    id: 14,
    title: "Batwara 1947",
    poster: "/img/vertical-movies/7.avif",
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

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

const MoviesList = ({
  items = defaultItems,
  onItemClick,
}: NewOnMoviemartProps) => (
  <section className="theme-color min-h-screen py-2 md:py-1">
    <div className="mx-auto max-w-8xl px-2 pb-2 sm:px-6 md:pb-14 lg:pl-25">
      <Title
        title="Film Trade"
        subtitle="Discover the latest movies and shows"
        watermark="Search Movies"
        href=""
      />
      {/* Cards per row: 3 (mobile) -> 4 (sm) -> 5 (md) -> 7 (desktop, lg+) */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
        {items.map((item) => (
          // min-w-0 lets a card shrink with its column instead of overflowing
          <div key={item.id} className="min-w-0">
            <VerticalCard item={item} onClick={onItemClick} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MoviesList;
