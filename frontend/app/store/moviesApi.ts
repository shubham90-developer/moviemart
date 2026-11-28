import { baseApi } from "./baseApi";
import type { ApiMeta, ApiResponse, ListResult } from "@app/types/api";

export interface ICastCrew {
  name: string;
  role: string;
  characterName: string;
  profileImage: string;
  bio: string;
  isMainCast: boolean;
}

export interface IReview {
  userId: string;
  userName: string;
  userImage: string;
  rating: number;
  reviewText: string;
  isVerified: boolean;
  helpfulCount: number;
  createdAt: string;
}

export interface ICast {
  name: string;
  type: string;
  image: string;
}

export interface ICrew {
  name: string;
  designation: string;
  image: string;
}

export interface IMovie {
  _id: string;
  title: string;
  originalTitle: string;
  description: string;
  releaseDate: string;
  duration: number;
  genres: string[];
  languages: string[];
  originalLanguage: string;
  rating: string;
  imdbRating: number;
  rottenTomatoesRating: number;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  cloudflareTrailerUid?: string;
  galleryImages: string[];
  country: string;
  castCrew: ICastCrew[];
  reviews: IReview[];
  averageRating: number;
  totalReviews: number;
  formats: string[];
  status: string;
  isActive: boolean;
  tags: string[];
  awards: string[];
  director: string;
  producer: string;
  uaCertification: string;
  cast: ICast[];
  crew: ICrew[];
  createdAt: string;
  updatedAt: string;
}

export interface GetMoviesParams {
  page?: number;
  limit?: number;
  search?: string;
  genre?: string;
  language?: string;
  sortBy?:
    | "title"
    | "releaseDate"
    | "imdbRating"
    | "averageRating"
    | "createdAt";
  sortOrder?: "asc" | "desc";
}

export interface PageParams {
  page?: number;
  limit?: number;
}

const emptyMeta: ApiMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const movieApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMovies: builder.query<ListResult<IMovie>, GetMoviesParams | void>({
      query: (params) => ({
        url: "/movies",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiResponse<IMovie[]>) => ({
        data: res.data ?? [],
        meta: res.meta ?? emptyMeta,
      }),
      providesTags: ["Movie"],
    }),

    getUpcomingMovies: builder.query<IMovie[], PageParams | void>({
      query: (params) => ({
        url: "/movies/upcoming",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiResponse<IMovie[]>) => res.data ?? [],
      providesTags: ["Movie"],
    }),

    getTopRatedMovies: builder.query<IMovie[], PageParams | void>({
      query: (params) => ({
        url: "/movies/top-rated",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiResponse<IMovie[]>) => res.data ?? [],
      providesTags: ["Movie"],
    }),

    getMoviesByGenre: builder.query<IMovie[], { genre: string } & PageParams>({
      query: ({ genre, ...params }) => ({
        url: `/movies/genre/${encodeURIComponent(genre)}`,
        params,
      }),
      transformResponse: (res: ApiResponse<IMovie[]>) => res.data ?? [],
      providesTags: ["Movie"],
    }),

    getMovieById: builder.query<IMovie, string>({
      query: (id) => `/movies/${id}`,
      transformResponse: (res: ApiResponse<IMovie>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "Movie", id }],
    }),
  }),
});

export const {
  useGetMoviesQuery,
  useGetUpcomingMoviesQuery,
  useGetTopRatedMoviesQuery,
  useGetMoviesByGenreQuery,
  useGetMovieByIdQuery,
} = movieApi;
