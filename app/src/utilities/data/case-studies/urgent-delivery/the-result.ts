
import type { ElementType } from 'react';

/* ==========================================================================
 * API Response Types
 * ========================================================================== */

export interface ApiResponseStep {
  step: string;
  title: string;
  desc: string;
}

export interface ApiTheResultItem {
  id: string;
  key: string;
  challenge: {
    title: string;
    desc: string;
  };
  response: {
    title: string;
    steps: ApiResponseStep[];
  };
  result: {
    eyebrow: string;
    iconKey: string;
    title: string;
    subtitle: string;
    points: string[];
  };
  images: {
    main: string | null;
    topRight: string | null;
    bottomRight: string | null;
  };
}

export interface TheResultResponse {
  results: ApiTheResultItem[];
}

/* ==========================================================================
 * Frontend / UI Types
 * ========================================================================== */

export interface ResponseStep {
  step: string;
  title: string;
  desc: string;
}

export interface TheResultData {
  id: string;
  key: string;
  challenge: {
    title: string;
    desc: string;
  };
  response: {
    title: string;
    steps: ResponseStep[];
  };
  result: {
    eyebrow: string;
    icon: ElementType;
    title: string;
    subtitle: string;
    points: string[];
  };
  images: {
    main: string | null;
    topRight: string | null;
    bottomRight: string | null;
  };
}
