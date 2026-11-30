import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";

export interface IGeneralSettings {
  number?: string;
  email?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
  favicon?: string;
  logo?: string;
}

export interface ISectionDivider {
  _id: string;
  sectionKey: string;
  title: string;
  subtitle: string;
  icon: string;
  isActive: boolean;
  order: number;
  style: Record<string, string | number | boolean>;
}

export interface ISectionTitle {
  _id: string;
  sectionKey: string;
  parentDivider: string;
  title: string;
  icon: string;
  viewMoreLink: string;
  isActive: boolean;
  order: number;
  style: Record<string, string | number | boolean>;
}

export interface ISectionSettings {
  dividers: ISectionDivider[];
  titles: ISectionTitle[];
  grouped: { divider: ISectionDivider; sections: ISectionTitle[] }[];
}

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // logo, favicon, phone, email, social links (navbar / footer / contact)
    getGeneralSettings: builder.query<IGeneralSettings, void>({
      query: () => "/general-settings",
      transformResponse: (res: ApiResponse<IGeneralSettings>) => res.data ?? {},
      providesTags: ["Settings"],
    }),

    // Home page section headings (title, icon, "view more" link)
    getSectionSettings: builder.query<ISectionSettings, void>({
      query: () => "/section-settings",
      transformResponse: (res: ApiResponse<ISectionSettings>) =>
        res.data ?? { dividers: [], titles: [], grouped: [] },
      providesTags: ["Settings"],
    }),
  }),
});

export const { useGetGeneralSettingsQuery, useGetSectionSettingsQuery } =
  settingsApi;
