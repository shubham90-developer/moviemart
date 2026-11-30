import { baseApi } from "./baseApi";
import type { ApiResponse } from "@app/types/api";
import { setCredentials, type AuthUser } from "./authSlice";

// NOTE: signin/signup return { success, message, token, data: user }
// (token is at the top level, not inside data).
interface AuthResponse {
  success: boolean;
  statusCode: number;
  message: string;
  token?: string;
  data: AuthUser;
}

export interface SignInBody {
  email: string;
  password: string;
}

export interface SignUpBody {
  name: string;
  email: string;
  password: string; // min 6
  phone?: string; // digits only, with country code
  img?: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<AuthResponse, SignInBody>({
      query: (body) => ({ url: "/auth/signin", method: "POST", body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.token)
            dispatch(setCredentials({ token: data.token, user: data.data }));
        } catch {
          /* component shows the error from the mutation */
        }
      },
    }),

    signUp: builder.mutation<AuthResponse, SignUpBody>({
      query: (body) => ({ url: "/auth/signup", method: "POST", body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.token)
            dispatch(setCredentials({ token: data.token, user: data.data }));
        } catch {
          /* ignore */
        }
      },
    }),

    requestOtp: builder.mutation<ApiResponse<unknown>, { phone: string }>({
      query: (body) => ({ url: "/auth/request-otp", method: "POST", body }),
    }),

    verifyOtp: builder.mutation<
      AuthResponse,
      { phone: string; otp: string }
    >({
      query: (body) => ({ url: "/auth/verify-otp", method: "POST", body }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.token)
            dispatch(setCredentials({ token: data.token, user: data.data }));
        } catch {
          /* ignore */
        }
      },
    }),

    resetPassword: builder.mutation<
      ApiResponse<unknown>,
      { phone: string; newPassword: string }
    >({
      query: (body) => ({ url: "/auth/reset-password", method: "POST", body }),
    }),

    getProfile: builder.query<AuthUser, string>({
      query: (id) => `/auth/profile/${id}`,
      transformResponse: (res: ApiResponse<AuthUser>) => res.data,
      providesTags: ["User"],
    }),

    // multipart: pass a FormData with name/phone/email and optional file field "img"
    updateProfile: builder.mutation<
      AuthUser,
      { id: string; body: FormData }
    >({
      query: ({ id, body }) => ({
        url: `/auth/profile/${id}`,
        method: "PUT",
        body,
      }),
      transformResponse: (res: ApiResponse<AuthUser>) => res.data,
      invalidatesTags: ["User"],
    }),

    changePassword: builder.mutation<
      ApiResponse<unknown>,
      { id: string; currentPassword: string; newPassword: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/auth/change-password/${id}`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useSignInMutation,
  useSignUpMutation,
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
} = authApi;
