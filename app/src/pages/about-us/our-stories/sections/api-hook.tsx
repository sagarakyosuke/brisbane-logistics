import { apiSlice } from '@/utilities/hooks/api/slice';

/* =====================================================================
 * Our Beginnings
 * ===================================================================== */

export interface ApiOurBeginningItem {
  id: string;
  title: string;
  desc: string;
  iconKey: string;
}

export interface ApiOurBeginningIntro {
  id: number;
  eyebrow: string;
  title: string;
  description1: string;
  description2: string;
  badge: string;
}

export interface OurBeginningsResponse {
  intro: ApiOurBeginningIntro | null;
  values: ApiOurBeginningItem[];
}

/* =====================================================================
 * Key Moments
 * ===================================================================== */

export interface ApiKeyMomentIntro {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface ApiKeyMoment {
  id: string;
  title: string;
  badge: string;
  iconKey: string;
}

export interface KeyMomentsResponse {
  intro: ApiKeyMomentIntro | null;
  moments: ApiKeyMoment[];
}

/* =====================================================================
 * Our Perspective
 * ===================================================================== */

export interface ApiOurPerspective {
  id: number;
  eyebrow: string;
  title: string;
  quote: string;
  authorName: string;
  authorRole: string;
  initials: string;
  image: string | null;
}

export interface OurPerspectiveResponse {
  perspective: ApiOurPerspective | null;
}

/* =====================================================================
 * API Endpoints
 * ===================================================================== */

export const aboutUsStoriesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOurBeginnings: builder.query<OurBeginningsResponse, void>({
      query: () => '/about-us/our-beginnings',
      providesTags: ['AboutUs'],
    }),

    getKeyMoments: builder.query<KeyMomentsResponse, void>({
      query: () => '/about-us/key-moments',
      providesTags: ['AboutUs'],
    }),

    getOurPerspective: builder.query<OurPerspectiveResponse, void>({
      query: () => '/about-us/our-perspective',
      providesTags: ['AboutUs'],
    }),
  }),
});

export const { useGetOurBeginningsQuery, useGetKeyMomentsQuery, useGetOurPerspectiveQuery } =
  aboutUsStoriesApi;
