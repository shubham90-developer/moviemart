import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export interface IFaq {
  _id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const faqApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFaqs: builder.query<IFaq[], { active?: boolean } | void>({
      query: (params) => ({
        url: "/faqs",
        params: { active: true, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiResponse<IFaq[]>) => res.data ?? [],
      providesTags: ["Faq"],
    }),
  }),
});

export const { useGetFaqsQuery } = faqApi;
