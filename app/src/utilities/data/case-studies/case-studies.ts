import type { ElementType } from 'react';

/* =====================================================================
 * API Response Types
 * These represent the exact structure returned by Laravel.
 * ===================================================================== */

export interface ApiCaseStudyPoint {
  id: number;
  label: string;
  desc: string;
  iconKey: string;
}

export interface ApiCaseStudy {
  id: string;
  key: string;
  tag: string;
  title: string;
  description: string;
  path: string;
  images: {
    main: string | null;
    topRight: string | null;
    bottomRight: string | null;
  };
  points: ApiCaseStudyPoint[];
}

export interface ApiPreviousCaseStudy {
  id: string;
  key: string;
  category: string;
  title: string;
  description: string;
  status: string;
  iconKey: string;
  image: string | null;
  path: string;
}

/* =====================================================================
 * API Response Wrappers
 * ===================================================================== */

export interface LatestResponse {
  latest: ApiCaseStudy[];
}

export interface PreviousResponse {
  previous: ApiPreviousCaseStudy[];
}

/* =====================================================================
 * Frontend / UI Types
 * These represent data ready for React components.
 * ===================================================================== */

export interface CaseStudyPoint {
  id: number;
  label: string;
  desc: string;
  icon: ElementType;
}

export interface CaseStudy {
  id: string;
  key: string;
  tag: string;
  title: string;
  description: string;
  path: string;
  images: {
    main: string | null;
    topRight: string | null;
    bottomRight: string | null;
  };
  points: CaseStudyPoint[];
}

export interface PreviousCaseStudy {
  id: string;
  key: string;
  category: string;
  title: string;
  description: string;
  status: string;
  icon: ElementType;
  image: string | null;
  path: string;
}
