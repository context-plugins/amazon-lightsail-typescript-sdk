import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tier of the partner membership. */
export const TierName = {
  Essential: "Essential",
  Growth: "Growth",
  Accelerate: "Accelerate",
  Premier: "Premier",
} as const;
export type TierName = (typeof TierName)[keyof typeof TierName] | (string & {});

export const tierNameSchema: EnumSchema<TierName> = s.enumOf<TierName>(TierName);
