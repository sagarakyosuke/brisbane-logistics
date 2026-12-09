/* =====================================================================
 * Types
 * ===================================================================== */

export interface ClientFeedback {
  id: number;
  quote: string;
  meta: string;
}

export interface ClientFeedbacksResponse {
  feedbacks: ClientFeedback[];
}
