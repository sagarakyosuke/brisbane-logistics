import { apiSlice } from '@/utilities/hooks/api/slice';

import type { LatestResponse, PreviousResponse } from '@/utilities/data/case-studies/case-studies';

export const caseStudiesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLatestCaseStudies: builder.query<LatestResponse, void>({
      query: () => '/case-studies/latest-case-studies',
      providesTags: ['CaseStudies'],
    }),

    getPreviousCaseStudies: builder.query<PreviousResponse, void>({
      query: () => '/case-studies/previous-case-studies',
      providesTags: ['CaseStudies'],
    }),
  }),
});

export const { useGetLatestCaseStudiesQuery, useGetPreviousCaseStudiesQuery } = caseStudiesApi;
