import { Metadata } from "next";
import EventsBookTicket from "./components/EventsBookTicket";

export const metadata: Metadata = {
  title: "Movie Mart | Film Trade",
  description:
    "Explore film trading, movie distribution, and industry opportunities.",
};

const EventsBookTicketPage = () => {
  return (
    <>
      <EventsBookTicket />
    </>
  );
};

export default EventsBookTicketPage;
