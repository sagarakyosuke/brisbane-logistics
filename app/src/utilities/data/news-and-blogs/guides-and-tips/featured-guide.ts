import type { ElementType } from 'react';

/* =====================================================================
 * API Types
 * ===================================================================== */

export interface ApiQuoteServiceOption {
  id: string;
  label: string;
  iconKey: string;
}

export interface ApiFeaturedGuide {
  id: number;
  key: string;
  eyebrow: string;
  title: string;
  desc: string;
  iconKey: string;
  checklist: string[];
  modal: {
    step: string;
    title: string;
    subtitle: string;
    services: ApiQuoteServiceOption[];
  };
}

export interface FeaturedGuideResponse {
  guide: ApiFeaturedGuide | null;
}

/* =====================================================================
 * Frontend / UI Types
 * ===================================================================== */

export interface QuoteServiceOption {
  id: string;
  label: string;
  icon: ElementType;
}

export interface FeaturedGuideData {
  eyebrow: string;
  title: string;
  desc: string;
  icon: ElementType;
  checklist: string[];
  modal: {
    step: string;
    title: string;
    subtitle: string;
    services: QuoteServiceOption[];
  };
}
