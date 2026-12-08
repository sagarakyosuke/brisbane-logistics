
import { apiSlice } from '@/utilities/hooks/api/slice';

import type {
  ApiArticle,
  ArticlesResponse,
} from '@/utilities/data/news-and-blogs/articles';

export const newsBlogsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getArticles: builder.query<ArticlesResponse, void>({
      query: () => '/news-and-blogs/articles',
      providesTags: ['NewsBlogs'],
    }),
  }),
});

export const { useGetArticlesQuery } = newsBlogsApi;

export type { ApiArticle, ArticlesResponse };
