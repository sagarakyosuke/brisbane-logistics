
import type { ElementType } from 'react';

/* ==========================================================================
 * API Response Types
 * ========================================================================== */

export interface ApiFaqQuestion {
  question: string;
  answer: string;
}

export interface ApiFaqTopic {
  id: string;
  title: string;
  desc: string;
  iconKey: string;
  questions: ApiFaqQuestion[];
}

export interface FaqsResponse {
  title: string;
  subtitle: string;
  topics: ApiFaqTopic[];
}

export interface ApiUsefulGuideItem {
  id: string;
  title: string;
  desc: string;
  iconKey: string;
  path: string;
}

export interface UsefulGuideResponse {
  guides: ApiUsefulGuideItem[];
}

/* ==========================================================================
 * Frontend / UI Types
 * ========================================================================== */

export interface FaqQuestion {
  question: string;
  answer: string;
}

export interface TopicItem {
  id: string;
  title: string;
  desc: string;
  icon: ElementType;
  questions: FaqQuestion[];
}

export interface WhatDoYouNeedData {
  title: string;
  subtitle: string;
  topics: TopicItem[];
}
