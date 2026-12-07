import { apiSlice } from '@/utilities/hooks/api/slice';

/* =====================================================================
 * Types
 * ===================================================================== */

/* ── Overview ─────────────────────────────────────────────────────── */

export interface ApiOverview {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaPath: string;
  image: string | null;
  imageAlt: string;
}

export interface OverviewResponse {
  overview: ApiOverview[];
}

/* ── What We Handle ───────────────────────────────────────────────── */

export interface ApiWhatWeHandleIntro {
  id: number;
  eyebrow: string;
  title: string;
}

export interface ApiWhatWeHandleItem {
  id: string;
  title: string;
  desc: string;
  iconKey: string;
}

export interface WhatWeHandleResponse {
  intro: ApiWhatWeHandleIntro | null;
  items: ApiWhatWeHandleItem[];
}

/* ── Why Choose Us ────────────────────────────────────────────────── */

export interface ApiWhyChooseIntro {
  id: number;
  eyebrow: string;
  title: string;
}

export interface ApiWhyChooseItem {
  id: string;
  title: string;
  desc: string;
  iconKey: string;
}

export interface WhyChooseResponse {
  intro: ApiWhyChooseIntro | null;
  values: ApiWhyChooseItem[];
}

/* =====================================================================
 * API Endpoints
 * ===================================================================== */

export const aboutUsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    /* ── Overview ─────────────────────────────────────────────────── */

    getOverview: builder.query<OverviewResponse, void>({
      query: () => '/about-us/overview',
      providesTags: ['AboutUs'],
    }),

    /* ── What We Handle ───────────────────────────────────────────── */

    getWhatWeHandle: builder.query<WhatWeHandleResponse, void>({
      query: () => '/about-us/what-we-handle',
      providesTags: ['AboutUs'],
    }),

    /* ── Why Choose Us ────────────────────────────────────────────── */

    getWhyChoose: builder.query<WhyChooseResponse, void>({
      query: () => '/about-us/why-choose',
      providesTags: ['AboutUs'],
    }),
  }),
});

/* =====================================================================
 * Hooks
 * ===================================================================== */

export const { useGetOverviewQuery, useGetWhatWeHandleQuery, useGetWhyChooseQuery } = aboutUsApi;
