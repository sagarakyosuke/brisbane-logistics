/* =====================================================================
 * Types
 * ===================================================================== */

export interface MoreFeedback {
  id: number;
  quote: string;
  author: string;
  tag: string;
}

export interface MoreClientFeedbacksResponse {
  feedbacks: MoreFeedback[];
}
