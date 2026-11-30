import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export interface IAdvertise {
  _id: string;
  image: string;
  link?: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export const advertiseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // The backend returns inactive ads too, so filter here
    getAdvertisements: builder.query<IAdvertise[], void>({
      query: () => "/advertisements",
      transformResponse: (res: ApiResponse<IAdvertise[]>) =>
        (res.data ?? []).filter((a) => a.status === "active"),
      providesTags: ["Advertise"],
    }),
  }),
});

export const { useGetAdvertisementsQuery } = advertiseApi;
