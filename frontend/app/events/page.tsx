import { Metadata } from "next";
import Events from "./components/Events";
import TopSlider from "./components/TopSlider";
import TopFilter from "./components/TopFilter";

export const metadata: Metadata = {
  title: "Movie Mart | Film Trade",
  description:
    "Explore film trading, movie distribution, and industry opportunities.",
};

const EventsPage = () => {
  return (
    <>
      <TopSlider />
      <TopFilter />
      <Events />
    </>
  );
};

export default EventsPage;
