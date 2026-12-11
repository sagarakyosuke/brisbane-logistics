/* eslint-disable react-refresh/only-export-components */

export { apiSlice } from '@/utilities/hooks/api/slice';

/* Case study response wrappers live in utilities/data */
export type { LatestResponse, PreviousResponse } from '@/utilities/data/case-studies/case-studies';

export {
  useGetLatestCaseStudiesQuery,
  useGetPreviousCaseStudiesQuery,
} from '@/pages/case-studies/sections/api-hook';

export {
  useGetTheResultQuery,
  type TheResultResponse,
} from '@/pages/case-studies/urgent-delivery/sections/api-hook';

export {
  useGetClientFeedbacksQuery,
  useGetMoreClientFeedbacksQuery,
  useGetWhyClientsStayQuery,
  type ClientFeedbacksResponse,
  type MoreClientFeedbacksResponse,
  type MoreFeedback,
} from '@/pages/case-studies/client-testimonials/sections/api-hook';

/* WhyClientsStay types live in utilities/data */
export type {
  WhyClientValue,
  ApiWhyClientsStayResponse,
} from '@/utilities/data/case-studies/client-testimonials/why-clients-stay-with-us';

export {
  useGetArticlesQuery,
  type ApiArticle,
  type ArticlesResponse,
} from '@/pages/news-and-blogs/sections/api-hook';

export {
  useGetCompanyUpdatesQuery,
  type CompanyUpdatesResponse,
} from '@/pages/news-and-blogs/company-updates/sections/api-hook';

export {
  useGetFeaturedGuideQuery,
  useGetBrowseByTopicQuery,
  useGetPracticalGuidesQuery,
  type FeaturedGuideResponse,
  type ApiFeaturedGuide,
} from '@/pages/news-and-blogs/guides-and-tips/sections/api-hook';

/* Guides & tips data types live in utilities/data */
export type {
  BrowseByTopicData,
  BrowseByTopicResponse,
} from '@/utilities/data/news-and-blogs/guides-and-tips/browse-by-topic';

export type {
  PracticalGuidesData,
  PracticalGuidesResponse,
} from '@/utilities/data/news-and-blogs/guides-and-tips/practical-guides';

export type { ApiQuoteServiceOption } from '@/utilities/data/news-and-blogs/guides-and-tips/featured-guide';

export {
  useGetWhatDoYouNeedQuery,
  useGetUsefulGuideQuery,
  type FaqsResponse,
  type UsefulGuideResponse,
} from '@/pages/faqs/sections/api-hook';

export {
  useGetOverviewQuery,
  useGetWhatWeHandleQuery,
  useGetWhyChooseQuery,
  type OverviewResponse,
  type WhatWeHandleResponse,
  type WhyChooseResponse,
} from '@/pages/about-us/overview/sections/api-hook';

export {
  useGetOurBeginningsQuery,
  useGetKeyMomentsQuery,
  useGetOurPerspectiveQuery,
  type OurBeginningsResponse,
  type ApiOurBeginningIntro,
  type ApiOurBeginningItem,
  type KeyMomentsResponse,
} from '@/pages/about-us/our-stories/sections/api-hook';

export {
  useGetMeetOurTeamQuery,
  useGetSeeTheTeamQuery,
  type MeetOurTeamResponse,
  type SeeTheTeamResponse,
} from '@/pages/about-us/our-teams/sections/api-hook';

export {
  useGetWarehouseGalleriesQuery,
  useGetWarehouseDetailsQuery,
  type WarehouseGalleriesResponse,
  type WarehouseDetailsResponse,
} from '@/pages/about-us/warehouse-teams/sections/api-hook';
