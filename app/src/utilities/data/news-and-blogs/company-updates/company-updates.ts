
/* ==========================================================================
 * API Response Types
 * ========================================================================== */

export interface CompanyUpdatesResponse {
  updates: UpdateItem[];
}

/* ==========================================================================
 * Frontend / UI Types
 * ========================================================================== */

export interface UpdateItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  linkLabel: string;
  linkPath: string;
  image: string | null;
  iconKey: string;
}
