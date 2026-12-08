
import { apiSlice } from '@/utilities/hooks/api/slice';

import type {
  FaqsResponse,
  UsefulGuideResponse,
} from '@/utilities/data/faqs/what-do-you-need';

export const faqsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getWhatDoYouNeed: builder.query<FaqsResponse, void>({
      query: () => '/faqs/what-do-you-need',
      providesTags: ['Faqs'],
    }),

    getUsefulGuide: builder.query<UsefulGuideResponse, void>({
      query: () => '/faqs/useful-guide',
      providesTags: ['Faqs'],
    }),
  }),
});

export const { useGetWhatDoYouNeedQuery, useGetUsefulGuideQuery } = faqsApi;

export type { FaqsResponse, UsefulGuideResponse };
