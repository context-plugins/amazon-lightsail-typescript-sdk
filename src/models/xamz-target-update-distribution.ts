import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDistribution = {
  Lightsail20161128UpdateDistribution: "Lightsail_20161128.UpdateDistribution",
} as const;
export type XAmzTargetUpdateDistribution =
  | (typeof XAmzTargetUpdateDistribution)[keyof typeof XAmzTargetUpdateDistribution]
  | (string & {});

export const xAmzTargetUpdateDistributionSchema: EnumSchema<XAmzTargetUpdateDistribution> =
  s.enumOf<XAmzTargetUpdateDistribution>(XAmzTargetUpdateDistribution);
