import { Metadata } from "next";
import TopSlider from "./components/TopSlider";
import TopFilter from "./components/TopFilter";
import MoviesList from "./components/MoviesList";

export const metadata: Metadata = {
  title: "Movie Mart | Film Trade",
  description:
    "Explore film trading, movie distribution, and industry opportunities.",
};

const WatchMoviesPage = () => {
  return (
    <>
      <TopSlider />
      <TopFilter />
      <MoviesList />
    </>
  );
};

export default WatchMoviesPage;
