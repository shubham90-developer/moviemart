import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export interface IEventCategory {
  _id: string;
  name: string;
  image: string;
  isMusicShow: boolean;
  isComedyShow: boolean;
  isActive: boolean;
  eventCount: number;
  createdAt: string;
  updatedAt: string;
}

const unwrap = (res: ApiResponse<IEventCategory[]>) => res.data ?? [];

export const eventCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEventCategories: builder.query<IEventCategory[], void>({
      query: () => "/event-categories",
      transformResponse: unwrap,
      providesTags: ["EventCategory"],
    }),
    getMusicShowCategories: builder.query<IEventCategory[], void>({
      query: () => "/event-categories/music-shows",
      transformResponse: unwrap,
      providesTags: ["EventCategory"],
    }),
    getComedyShowCategories: builder.query<IEventCategory[], void>({
      query: () => "/event-categories/comedy-shows",
      transformResponse: unwrap,
      providesTags: ["EventCategory"],
    }),
    getEventCategoryById: builder.query<IEventCategory, string>({
      query: (id) => `/event-categories/${id}`,
      transformResponse: (res: ApiResponse<IEventCategory>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "EventCategory", id }],
    }),
  }),
});

export const {
  useGetEventCategoriesQuery,
  useGetMusicShowCategoriesQuery,
  useGetComedyShowCategoriesQuery,
  useGetEventCategoryByIdQuery,
} = eventCategoryApi;
