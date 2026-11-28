import React from "react";
import HomeBanner from "@app/pages/HomeBanner";
import NewOnMoviemart from "@app/pages/NewOnMoviemart";
import ProfitablePicks from "@app/pages/ProfitablePicks";
import Top10Picks from "@app/pages/Top10Picks";
import PopularShows from "@app/pages/PopularShows";
import UpcomingEvents from "@app/pages/UpcomingEvents";
import TrandingEvents from "@app/pages/TrandingEvents";
import EventsCategory from "@app/pages/EventsCategory";
import ComingMovies from "@app/pages/ComingMovies";
import BolloywoodMovies from "@app/pages/BolloywoodMovies";
import PopularLanguages from "@/app/pages/PopularLanguages";
import PopularGeners from "@app/pages/PopularGeners";
import TopWebServies from "@app/pages/TopWebServies";
import Faq from "./pages/Faq";

const Homepage = () => {
  return (
    <>
      <HomeBanner />
      <NewOnMoviemart />
      <ProfitablePicks />
      <Top10Picks />
      <PopularShows />

      {/* events */}
      <UpcomingEvents />
      <EventsCategory />
      <TrandingEvents />

      {/* watch Movies */}
      <ComingMovies />
      <BolloywoodMovies />
      <PopularLanguages />
      <PopularGeners />
      <TopWebServies />

      {/* bottom info */}
      <Faq />
    </>
  );
};

export default Homepage;
