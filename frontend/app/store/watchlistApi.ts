import { baseApi } from "./baseApi";
import type { ApiMeta, ApiResponse, ListResult } from "@app/types/api";

export type WatchlistType = "movie" | "event" | "watch-video";

export interface IWatchlistItem {
  _id: string;
  itemType: WatchlistType;
  addedAt: string;
  // populated document – fields differ per itemType
  item: Record<string, unknown> & { _id: string; title: string };
}

export interface WatchlistBody {
  itemType: WatchlistType;
  itemId: string;
}

const emptyMeta: ApiMeta = { page: 1, limit: 20, total: 0, totalPages: 1 };

// All watchlist endpoints need the user to be logged in (token header is
// added automatically by baseApi).
export const watchlistApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getWatchlist: builder.query<
      ListResult<IWatchlistItem>,
      { itemType?: WatchlistType; page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: "/watchlist",
        params: { page: 1, limit: 20, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiResponse<IWatchlistItem[]>) => ({
        data: res.data ?? [],
        meta: res.meta ?? emptyMeta,
      }),
      providesTags: ["Watchlist"],
    }),

    getWatchlistCounts: builder.query<Record<string, number>, void>({
      query: () => "/watchlist/counts",
      transformResponse: (res: ApiResponse<Record<string, number>>) =>
        res.data ?? {},
      providesTags: ["Watchlist"],
    }),

    checkWatchlist: builder.query<
      boolean,
      { itemType: WatchlistType; itemId: string }
    >({
      query: ({ itemType, itemId }) => `/watchlist/check/${itemType}/${itemId}`,
      transformResponse: (res: ApiResponse<{ inWatchlist: boolean }>) =>
        !!res.data?.inWatchlist,
      providesTags: ["Watchlist"],
    }),

    addToWatchlist: builder.mutation<ApiResponse<unknown>, WatchlistBody>({
      query: (body) => ({ url: "/watchlist", method: "POST", body }),
      invalidatesTags: ["Watchlist"],
    }),

    removeFromWatchlist: builder.mutation<ApiResponse<unknown>, WatchlistBody>({
      query: (body) => ({ url: "/watchlist", method: "DELETE", body }),
      invalidatesTags: ["Watchlist"],
    }),
  }),
});

export const {
  useGetWatchlistQuery,
  useGetWatchlistCountsQuery,
  useCheckWatchlistQuery,
  useAddToWatchlistMutation,
  useRemoveFromWatchlistMutation,
} = watchlistApi;
