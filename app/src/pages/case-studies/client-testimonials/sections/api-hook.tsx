import { apiSlice } from '@/utilities/hooks/api/slice';

import type {
  ClientFeedback,
  ClientFeedbacksResponse,
} from '@/utilities/data/case-studies/client-testimonials/client-feedbacks';

import type {
  MoreFeedback,
  MoreClientFeedbacksResponse,
} from '@/utilities/data/case-studies/client-testimonials/more-client-feedbacks';

import type { WhyClientValue, ApiWhyClientsStayResponse } from '@/utilities/data/case-studies/client-testimonials/why-clients-stay-with-us';

/* =====================================================================
 * API
 * ===================================================================== */

export const clientTestimonialsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getClientFeedbacks: builder.query<ClientFeedbacksResponse, void>({
      query: () => '/case-studies/client-feedbacks',
      providesTags: ['CaseStudies'],
    }),

    getMoreClientFeedbacks: builder.query<MoreClientFeedbacksResponse, void>({
      query: () => '/case-studies/more-client-feedbacks',
      providesTags: ['CaseStudies'],
    }),

    getWhyClientsStay: builder.query<ApiWhyClientsStayResponse[], void>({
      query: () => '/case-studies/why-clients-stay-with-us',
      providesTags: ['CaseStudies'],
    }),
  }),
});

/* =====================================================================
 * Hooks
 * ===================================================================== */

export const {
  useGetClientFeedbacksQuery,
  useGetMoreClientFeedbacksQuery,
  useGetWhyClientsStayQuery,
} = clientTestimonialsApi;

/* =====================================================================
 * Types
 * ===================================================================== */

export type { ClientFeedback, ClientFeedbacksResponse, MoreClientFeedbacksResponse, MoreFeedback, WhyClientValue, ApiWhyClientsStayResponse };