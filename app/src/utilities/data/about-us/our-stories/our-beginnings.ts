/* =====================================================================
 * Types
 * ===================================================================== */

export interface OurBeginningsValue {
  id: string;
  title: string;
  desc: string;
  iconKey: string;
}

export interface OurBeginningsIntro {
  id: number;
  eyebrow: string;
  title: string;
  description1: string;
  description2: string;
  badge: string;
}

export interface OurBeginningsData {
  intro: OurBeginningsIntro | null;
  values: OurBeginningsValue[];
}
