import { createContext, useContext } from 'react';
import type {
  ClientFeedbacksResponse,
  MoreClientFeedbacksResponse,
  ApiWhyClientsStayResponse,
  ArticlesResponse,
  CompanyUpdatesResponse,
  FeaturedGuideResponse,
  BrowseByTopicResponse,
  PracticalGuidesResponse,
  FaqsResponse,
  UsefulGuideResponse,
  OverviewResponse,
  WhatWeHandleResponse,
  WhyChooseResponse,
  OurBeginningsResponse,
  KeyMomentsResponse,
  MeetOurTeamResponse,
  SeeTheTeamResponse,
} from '@/utilities/hooks/api';

/* =====================================================================
 * Types
 * ===================================================================== */

interface ApiData {
  clientFeedbacks: ClientFeedbacksResponse['feedbacks'] | undefined;
  moreClientFeedbacks: MoreClientFeedbacksResponse['feedbacks'] | undefined;
  whyClientsStay: ApiWhyClientsStayResponse[] | undefined;
  articles: ArticlesResponse['articles'] | undefined;
  companyUpdates: CompanyUpdatesResponse['updates'] | undefined;
  featuredGuide: FeaturedGuideResponse['guide'] | null;
  browseByTopic: BrowseByTopicResponse | undefined;
  practicalGuides: PracticalGuidesResponse | undefined;
  whatDoYouNeed: FaqsResponse | undefined;
  usefulGuide: UsefulGuideResponse | undefined;
  overview: OverviewResponse['overview'] | null;
  whatWeHandle: WhatWeHandleResponse | undefined;
  whyChoose: WhyChooseResponse | undefined;
  ourBeginnings: OurBeginningsResponse | undefined;
  keyMoments: KeyMomentsResponse | undefined;
  meetOurTeam: MeetOurTeamResponse | undefined;
  seeTheTeam: SeeTheTeamResponse | undefined;
}

export interface ApiContextValue {
  data: ApiData | null;
  isLoading: boolean;
  isError: boolean;
}

/* =====================================================================
 * Context & Hook
 * ===================================================================== */

export const ApiContext = createContext<ApiContextValue>({
  data: null,
  isLoading: false,
  isError: false,
});

export const useApi = () => useContext(ApiContext);
