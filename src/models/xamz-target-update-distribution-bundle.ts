import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDistributionBundle = {
  Lightsail20161128UpdateDistributionBundle: "Lightsail_20161128.UpdateDistributionBundle",
} as const;
export type XAmzTargetUpdateDistributionBundle =
  | (typeof XAmzTargetUpdateDistributionBundle)[keyof typeof XAmzTargetUpdateDistributionBundle]
  | (string & {});

export const xAmzTargetUpdateDistributionBundleSchema: EnumSchema<XAmzTargetUpdateDistributionBundle> =
  s.enumOf<XAmzTargetUpdateDistributionBundle>(XAmzTargetUpdateDistributionBundle);
