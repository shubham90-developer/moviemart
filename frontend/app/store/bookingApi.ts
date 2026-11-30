import { baseApi } from "./baseApi";
import type { ApiMeta, ApiResponse, ListResult } from "@app/types/api";

export interface CustomerDetails {
  name: string;
  email: string;
  phone?: string;
}

export interface CreateBookingBody {
  userId: string;
  quantity: number;
  bookingType?: "ticket" | "pass";
  seatType?: string;
  eventPass?: string; // pass name when bookingType = "pass"
  eventCategory: string; // e.g. "Ticket Booking"
  attendanceDate?: string;
  countryCode?: string; // used by the Razorpay order endpoint (default IN)
  customerDetails: CustomerDetails;
}

export interface IEventBooking {
  _id: string;
  eventId: string | { _id: string; title: string; posterImage?: string };
  userId: string;
  quantity: number;
  bookingType?: "ticket" | "pass";
  seatType?: string;
  finalAmount: number;
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
  bookingStatus: "confirmed" | "cancelled" | "expired";
  bookedAt: string;
  [key: string]: unknown;
}

export interface GetBookingsParams {
  userId?: string;
  eventId?: string;
  paymentStatus?: IEventBooking["paymentStatus"];
  bookingStatus?: IEventBooking["bookingStatus"];
  page?: number;
  limit?: number;
  sortBy?: "bookedAt" | "finalAmount" | "createdAt";
  sortOrder?: "asc" | "desc";
}

export interface VerifyPaymentBody {
  orderId: string;
  paymentId: string;
  signature: string;
}

const emptyMeta: ApiMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // "My tickets" page – always pass the logged-in user's id
    getEventBookings: builder.query<
      ListResult<IEventBooking>,
      GetBookingsParams | void
    >({
      query: (params) => ({
        url: "/events/bookings",
        params: { page: 1, limit: 10, ...(params ?? {}) },
      }),
      transformResponse: (res: ApiResponse<IEventBooking[]>) => ({
        data: res.data ?? [],
        meta: res.meta ?? emptyMeta,
      }),
      providesTags: ["Booking"],
    }),

    getEventBookingById: builder.query<IEventBooking, string>({
      query: (id) => `/events/bookings/${id}`,
      transformResponse: (res: ApiResponse<IEventBooking>) => res.data,
      providesTags: (_r, _e, id) => [{ type: "Booking", id }],
    }),

    getEventTicket: builder.query<Record<string, unknown>, string>({
      query: (bookingId) => `/events/bookings/${bookingId}/ticket`,
      transformResponse: (res: ApiResponse<Record<string, unknown>>) =>
        res.data,
    }),

    // Step 1 of paid checkout: creates the booking + Razorpay order.
    // Open the Razorpay checkout with the order details in `data`.
    createRazorpayOrder: builder.mutation<
      ApiResponse<Record<string, unknown>>,
      { eventId: string; body: CreateBookingBody }
    >({
      query: ({ eventId, body }) => ({
        url: `/events/${eventId}/payment/create-order`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Booking", "Event"],
    }),

    // Step 2: after Razorpay success callback
    verifyRazorpayPayment: builder.mutation<
      ApiResponse<Record<string, unknown>>,
      VerifyPaymentBody
    >({
      query: (body) => ({
        url: "/events/payment/verify",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Booking", "Event"],
    }),

    getPaymentStatus: builder.query<Record<string, unknown>, string>({
      query: (orderId) => `/events/payment/status/${orderId}`,
      transformResponse: (res: ApiResponse<Record<string, unknown>>) =>
        res.data,
    }),

    cancelEventBooking: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({ url: `/events/bookings/${id}/cancel`, method: "PUT" }),
      invalidatesTags: ["Booking", "Event"],
    }),
  }),
});

export const {
  useGetEventBookingsQuery,
  useGetEventBookingByIdQuery,
  useGetEventTicketQuery,
  useCreateRazorpayOrderMutation,
  useVerifyRazorpayPaymentMutation,
  useGetPaymentStatusQuery,
  useCancelEventBookingMutation,
} = bookingApi;
