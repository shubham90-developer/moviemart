import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

// /categories  -> general categories (title + image)
export interface ICategory {
  _id: string;
  title: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

// /movies/categories -> movie genres/categories (title + status)
export interface IMovieCategory {
  _id: string;
  title: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<ICategory[], void>({
      query: () => "/categories",
      transformResponse: (res: ApiResponse<ICategory[]>) => res.data ?? [],
      providesTags: ["Category"],
    }),
    getCategoryById: builder.query<ICategory, string>({
      query: (id) => `/categories/${id}`,
      transformResponse: (res: ApiResponse<ICategory>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "Category", id }],
    }),
    // Only active ones – use these for filters / genre chips
    getMovieCategories: builder.query<IMovieCategory[], void>({
      query: () => "/movies/categories",
      transformResponse: (res: ApiResponse<IMovieCategory[]>) =>
        (res.data ?? []).filter((c) => c.status === "active"),
      providesTags: ["MovieCategory"],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryByIdQuery,
  useGetMovieCategoriesQuery,
} = categoryApi;
