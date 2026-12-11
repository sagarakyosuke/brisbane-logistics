/* =====================================================================
 * Types
 * ===================================================================== */

export interface WhyClientValue {
  id: string;
  key: string;
  title: string;
  description: string;
  iconKey: string;
}

export interface WhyClientsStayData {
  values: WhyClientValue[];
}

/* API response wrapper — matches ApiData.whyClientsStay: ApiWhyClientsStayResponse[] */
export type ApiWhyClientsStayResponse = WhyClientValue;
