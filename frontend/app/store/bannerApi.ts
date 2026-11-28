import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export type BannerType = "home" | "film_mart" | "events" | "watch_movies";
export type BannerPlatform = "web" | "mobile" | "both";

export interface IBanner {
  _id: string;
  title: string;
  image: string;
  bannerType: BannerType;
  platform: BannerPlatform;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface GetBannersParams {
  bannerType?: BannerType;
  platform?: "web" | "mobile";
  active?: boolean;
}

export const bannerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBanners: builder.query<IBanner[], GetBannersParams | void>({
      query: (params) => ({
        url: "/banners",
        params: {
          active: true,
          platform: "web",
          ...(params ?? {}),
        },
      }),
      transformResponse: (res: ApiResponse<IBanner[]>) => res.data ?? [],
      providesTags: ["Banner"],
    }),

    getBannerById: builder.query<IBanner, string>({
      query: (id) => `/banners/${id}`,
      transformResponse: (res: ApiResponse<IBanner>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "Banner", id }],
    }),
  }),
});

export const { useGetBannersQuery, useGetBannerByIdQuery } = bannerApi;
