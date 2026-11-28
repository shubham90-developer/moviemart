"use client";

import EventsCard, { type EventItem } from "@/app/components/EventsCard";

const defaultItems: EventItem[] = [
  {
    id: 1,
    title: "Film Festival",
    poster: "/img/events/e1.webp",
    date: "24 Nov",
    location: "Mumbai",
    sponsor: "Moviemart",
    price: "₹499",
  },
  {
    id: 2,
    title: "Indie Shorts Night",
    poster: "/img/events/e2.jpg",
    date: "02 Dec",
    location: "Pune",
    sponsor: "FilmTrade",
    price: "₹299",
  },
  {
    id: 3,
    title: "Directors' Meetup",
    poster: "/img/events/e3.webp",
    date: "10 Dec",
    location: "Delhi",
    sponsor: "CineHub",
    price: "Free",
  },
  {
    id: 4,
    title: "Directors' Meetup",
    poster: "/img/events/e4.jpg",
    date: "10 Dec",
    location: "Delhi",
    sponsor: "CineHub",
    price: "Free",
  },
  {
    id: 5,
    title: "Directors' Meetup",
    poster: "/img/events/e5.jpg",
    date: "10 Dec",
    location: "Delhi",
    sponsor: "CineHub",
    price: "Free",
  },
  {
    id: 6,
    title: "Directors' Meetup",
    poster: "/img/events/e6.jpg",
    date: "10 Dec",
    location: "Delhi",
    sponsor: "CineHub",
    price: "Free",
  },
];

const Events = ({ items = defaultItems }: { items?: EventItem[] }) => (
  <section className="theme-color py-2 md:py-1">
    <div className="mx-auto max-w-8xl px-2 pb-2 sm:pl-1 md:pb-14 md:pr-1 lg:pl-25">
      {/* 3 cols mobile, 4 tablet, 7 desktop */}
      <div className="grid grid-cols-3 gap-2 md:grid-cols-4 md:gap-3 xl:grid-cols-7">
        {items.map((item) => (
          <EventsCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  </section>
);

export default Events;
