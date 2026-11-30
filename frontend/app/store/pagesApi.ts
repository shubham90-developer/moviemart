import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

// Every content page is a single document: { content: "<html string>" }
export interface IPageContent {
  content: string;
  createdAt?: string;
  updatedAt?: string;
}

const page = (url: string) => ({
  query: () => url,
  transformResponse: (res: ApiResponse<IPageContent | null>) =>
    res.data ?? { content: "" },
  providesTags: ["Page" as const],
});

export const pagesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPrivacyPolicy: builder.query<IPageContent, void>(page("/privacy-policy")),
    getTermsCondition: builder.query<IPageContent, void>(
      page("/terms-condition"),
    ),
    getCancellationRefund: builder.query<IPageContent, void>(
      page("/cancellation-refund"),
    ),
    getPartnerTerms: builder.query<IPageContent, void>(page("/partner-terms")),
    getAboutUs: builder.query<IPageContent, void>(page("/about-us")),
    getContactUs: builder.query<IPageContent, void>(page("/contact-us")),
    getHelpCenter: builder.query<IPageContent, void>(page("/help-center")),
    getHelpSupport: builder.query<IPageContent, void>(page("/help-support")),
  }),
});

export const {
  useGetPrivacyPolicyQuery,
  useGetTermsConditionQuery,
  useGetCancellationRefundQuery,
  useGetPartnerTermsQuery,
  useGetAboutUsQuery,
  useGetContactUsQuery,
  useGetHelpCenterQuery,
  useGetHelpSupportQuery,
} = pagesApi;
