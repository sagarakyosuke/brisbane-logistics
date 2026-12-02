
import { apiSlice } from '@/utilities/hooks/api/slice';
import type { TheResultResponse } from '@/utilities/data/case-studies/urgent-delivery/the-result';

export type { TheResultResponse } from '@/utilities/data/case-studies/urgent-delivery/the-result';

export const theResultApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTheResult: builder.query<TheResultResponse, void>({
      query: () => '/case-studies/the-result',
      providesTags: ['CaseStudies'],
    }),
  }),
});

export const { useGetTheResultQuery } = theResultApi;
