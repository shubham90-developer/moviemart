import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export interface IHomepageCategory {
  _id: string;
  title: string;
  image: string;
  link: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const homepageCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHomepageCategories: builder.query<IHomepageCategory[], void>({
      query: () => ({ url: "/homepage-categories", params: { active: true } }),
      transformResponse: (res: ApiResponse<IHomepageCategory[]>) =>
        res.data ?? [],
      providesTags: ["HomepageCategory"],
    }),
    getHomepageCategoryById: builder.query<IHomepageCategory, string>({
      query: (id) => `/homepage-categories/${id}`,
      transformResponse: (res: ApiResponse<IHomepageCategory>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "HomepageCategory", id }],
    }),
  }),
});

export const { useGetHomepageCategoriesQuery, useGetHomepageCategoryByIdQuery } =
  homepageCategoryApi;
