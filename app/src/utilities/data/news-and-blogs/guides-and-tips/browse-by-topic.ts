export interface TopicItem {
  id: number;
  key: string;
  title: string;
  desc: string;
  iconKey: string;
  path: string;
}

export interface BrowseByTopicData {
  title: string;
  topics: TopicItem[];
}

/* API response wrapper — matches ApiData.browseByTopic: BrowseByTopicResponse */
export type BrowseByTopicResponse = BrowseByTopicData;
