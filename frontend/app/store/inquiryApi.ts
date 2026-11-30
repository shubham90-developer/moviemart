import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export interface InquiryBody {
  name: string;
  email: string;
  phone: string; // min 5 chars
  purpose: string;
  message: string;
}

// Film-trade / "become a vendor" style contract request
export interface ContractBody {
  name: string;
  brandName: string;
  phoneNumber: string;
  emailAddress: string;
  message: string;
}

export const inquiryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Contact / feedback / film-trade enquiry forms
    createInquiry: builder.mutation<ApiResponse<unknown>, InquiryBody>({
      query: (body) => ({ url: "/inquiries", method: "POST", body }),
    }),
    createContract: builder.mutation<ApiResponse<unknown>, ContractBody>({
      query: (body) => ({ url: "/contracts", method: "POST", body }),
    }),
  }),
});

export const { useCreateInquiryMutation, useCreateContractMutation } =
  inquiryApi;
