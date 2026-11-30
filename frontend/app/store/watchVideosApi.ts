import { baseApi } from "./baseApi";
import type { ApiMeta, ApiResponse, ListResult } from "@app/types/api";

// The video document is large; the fields below are the ones the UI needs.
// Add more here as you use them.
export interface IWatchVideo {
  _id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  posterUrl?: string;
  duration?: number;
  videoType?: string;
  genres?: string[];
  isFree?: boolean;
  price?: number;
  viewCount?: number;
  likeCount?: number;
  channelId?: string | { _id: string; name: string; logoUrl?: string };
  [key: string]: unknown;
}

export interface IWatchCategory {
  _id: string;
  title?: string;
  name?: string;
  [key: string]: unknown;
}

interface PageParams {
  page?: number;
  limit?: number;
}

const emptyMeta: ApiMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

const toList = (res: ApiResponse<IWatchVideo[]>): ListResult<IWatchVideo> => ({
  data: res.data ?? [],
  meta: res.meta ?? emptyMeta,
});

export const watchVideosApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFeaturedVideos: builder.query<ListResult<IWatchVideo>, PageParams | void>(
      {
        query: (params) => ({
          url: "/watch-videos/featured",
          params: { page: 1, limit: 10, ...(params ?? {}) },
        }),
        transformResponse: toList,
        providesTags: ["WatchVideo"],
      },
    ),

    getTrendingVideos: builder.query<ListResult<IWatchVideo>, PageParams | void>(
      {
        query: (params) => ({
          url: "/watch-videos/trending",
          params: { page: 1, limit: 10, ...(params ?? {}) },
        }),
        transformResponse: toList,
        providesTags: ["WatchVideo"],
      },
    ),

    getRecommendedVideos: builder.query<
      ListResult<IWatchVideo>,
      PageParams | void
    >({
      query: (params) => ({
        url: "/watch-videos/recommended",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: toList,
      providesTags: ["WatchVideo"],
    }),

    getWatchCategories: builder.query<IWatchCategory[], void>({
      query: () => "/watch-videos/categories",
      transformResponse: (res: ApiResponse<IWatchCategory[]>) => res.data ?? [],
    }),

    getVideosByChannel: builder.query<
      ListResult<IWatchVideo>,
      { channelId: string } & PageParams
    >({
      query: ({ channelId, ...params }) => ({
        url: `/watch-videos/channels/${channelId}/videos`,
        params,
      }),
      transformResponse: toList,
      providesTags: ["WatchVideo"],
    }),

    getWatchVideoById: builder.query<IWatchVideo, string>({
      query: (id) => `/watch-videos/${id}`,
      transformResponse: (res: ApiResponse<IWatchVideo>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "WatchVideo", id }],
    }),

    getVideoReviews: builder.query<Record<string, unknown>[], string>({
      query: (videoId) => `/watch-videos/${videoId}/reviews`,
      transformResponse: (res: ApiResponse<Record<string, unknown>[]>) =>
        res.data ?? [],
    }),
  }),
});

export const {
  useGetFeaturedVideosQuery,
  useGetTrendingVideosQuery,
  useGetRecommendedVideosQuery,
  useGetWatchCategoriesQuery,
  useGetVideosByChannelQuery,
  useGetWatchVideoByIdQuery,
  useGetVideoReviewsQuery,
} = watchVideosApi;
