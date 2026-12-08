
/* ==========================================================================
 * API Response Types
 * ========================================================================== */

export interface ApiArticle {
  id: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  content: string;
  image: string | null;
  isFeatured: boolean;
}

export interface ArticlesResponse {
  articles: ApiArticle[];
}

/* ==========================================================================
 * Frontend / UI Types
 * ========================================================================== */

export interface ArticleItem {
  id: string;
  category: string;
  title: string;
  description: string;
  content: string;
  image?: string;
  isFeatured?: boolean;
}
