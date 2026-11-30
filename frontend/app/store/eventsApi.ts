import { baseApi } from "./baseApi";
import type { ApiMeta, ApiResponse, ListResult } from "@app/types/api";

export interface IEventLocation {
  venueName: string;
  address: string;
  city: string;
  state?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
}

export interface ISeatType {
  name: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
}

export interface IEventPass {
  name: string;
  price: number;
  totalPasses: number;
  availablePasses: number;
  maxPassesPerPerson: number;
  foodIncluded?: boolean;
  parkingAvailable?: boolean;
  description?: string;
}

export interface IEventPerformer {
  name: string;
  type: "artist" | "comedian" | "band" | "speaker" | "other";
  image?: string;
  bio?: string;
}

export interface IEventOrganizer {
  name: string;
  email?: string;
  phone?: string;
  logo?: string;
}

export interface IEvent {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  category: string;
  categoryId?: string;
  eventCategories: string[]; // Awardee, Sponsored, Ticket Booking, Participate
  eventLanguage: string;
  startDate: string;
  endDate?: string;
  startTime: string;
  endTime: string;
  location: IEventLocation;
  ticketPrice: number;
  totalSeats: number;
  availableSeats: number;
  seatTypes: ISeatType[];
  eventPasses: IEventPass[];
  maxTicketsPerPerson: number;
  posterImage: string;
  verticalPoster?: string;
  videoUrl?: string;
  cloudflareVideoUid?: string;
  galleryImages: string[];
  performers: IEventPerformer[];
  organizers: IEventOrganizer[];
  tags: string[];
  totalTicketsSold: number;
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  isActive: boolean;
  homeSection?: string;
  isGovernmentEvent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PageParams {
  page?: number;
  limit?: number;
}

export interface GetEventsParams extends PageParams {
  search?: string;
  eventType?: string;
  category?: string;
  categoryId?: string;
  eventLanguage?: string;
  city?: string;
  status?: IEvent["status"];
  startDate?: string;
  endDate?: string;
  minPrice?: number;
  maxPrice?: number;
  homeSection?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

const emptyMeta: ApiMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

const toList = (res: ApiResponse<IEvent[]>): ListResult<IEvent> => ({
  data: res.data ?? [],
  meta: res.meta ?? emptyMeta,
});

export const eventsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query<ListResult<IEvent>, GetEventsParams | void>({
      query: (params) => ({
        url: "/events",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getUpcomingEvents: builder.query<ListResult<IEvent>, PageParams | void>({
      query: (params) => ({
        url: "/events/upcoming",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getBestEventsThisWeek: builder.query<
      ListResult<IEvent>,
      PageParams | void
    >({
      query: (params) => ({
        url: "/events/best-this-week",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getEventsByType: builder.query<
      ListResult<IEvent>,
      { type: string } & PageParams
    >({
      query: ({ type, ...params }) => ({
        url: `/events/type/${encodeURIComponent(type)}`,
        params,
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getEventsByLocation: builder.query<
      ListResult<IEvent>,
      { city: string } & PageParams
    >({
      query: ({ city, ...params }) => ({
        url: `/events/location/${encodeURIComponent(city)}`,
        params,
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getEventsByCategory: builder.query<
      ListResult<IEvent>,
      { categoryId: string } & PageParams
    >({
      query: ({ categoryId, ...params }) => ({
        url: `/events/category/${categoryId}`,
        params,
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getEventsByLanguage: builder.query<
      ListResult<IEvent>,
      { language: string } & PageParams
    >({
      query: ({ language, ...params }) => ({
        url: `/events/language/${encodeURIComponent(language)}`,
        params,
      }),
      transformResponse: toList,
      providesTags: ["Event"],
    }),

    getEventById: builder.query<IEvent, string>({
      query: (id) => `/events/${id}`,
      transformResponse: (res: ApiResponse<IEvent>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "Event", id }],
    }),
  }),
});

export const {
  useGetEventsQuery,
  useGetUpcomingEventsQuery,
  useGetBestEventsThisWeekQuery,
  useGetEventsByTypeQuery,
  useGetEventsByLocationQuery,
  useGetEventsByCategoryQuery,
  useGetEventsByLanguageQuery,
  useGetEventByIdQuery,
} = eventsApi;
