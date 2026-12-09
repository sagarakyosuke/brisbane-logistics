import { apiSlice } from '@/utilities/hooks/api/slice';

import type {
  ApiFeaturedGuide,
  ApiQuoteServiceOption,
  FeaturedGuideResponse,
} from '@/utilities/data/news-and-blogs/guides-and-tips/featured-guide';

import type {
  BrowseByTopicData,
} from '@/utilities/data/news-and-blogs/guides-and-tips/browse-by-topic';

import type {
  PracticalGuidesData,
} from '@/utilities/data/news-and-blogs/guides-and-tips/practical-guides';

/* =====================================================================
 * API Endpoints
 * ===================================================================== */

export const guidesAndTipsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getFeaturedGuide: builder.query<FeaturedGuideResponse, void>({
      query: () => '/news-and-blogs/featured-guide',
      providesTags: ['NewsBlogs'],
    }),

    getBrowseByTopic: builder.query<BrowseByTopicData, void>({
      query: () => '/news-and-blogs/browse-by-topic',
      providesTags: ['NewsBlogs'],
    }),

    getPracticalGuides: builder.query<PracticalGuidesData, void>({
      query: () => '/news-and-blogs/practical-guides',
      providesTags: ['NewsBlogs'],
    }),
  }),
});

/* =====================================================================
 * API Hooks
 * ===================================================================== */

export const {
  useGetFeaturedGuideQuery,
  useGetBrowseByTopicQuery,
  useGetPracticalGuidesQuery,
} = guidesAndTipsApi;

/* =====================================================================
 * Shared Type Exports
 * ===================================================================== */

export type {
  ApiFeaturedGuide,
  ApiQuoteServiceOption,
  FeaturedGuideResponse,
  BrowseByTopicData,
  PracticalGuidesData,
};