
import { apiSlice } from '@/utilities/hooks/api/slice';

import type {
  CompanyUpdatesResponse,
} from '@/utilities/data/news-and-blogs/company-updates/company-updates';

export const companyUpdatesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCompanyUpdates: builder.query<CompanyUpdatesResponse, void>({
      query: () => '/news-and-blogs/company-updates',
      providesTags: ['NewsBlogs'],
    }),
  }),
});

export const { useGetCompanyUpdatesQuery } = companyUpdatesApi;

export type { CompanyUpdatesResponse };
