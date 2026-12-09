import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDistributionBundles = {
  Lightsail20161128GetDistributionBundles: "Lightsail_20161128.GetDistributionBundles",
} as const;
export type XAmzTargetGetDistributionBundles =
  | (typeof XAmzTargetGetDistributionBundles)[keyof typeof XAmzTargetGetDistributionBundles]
  | (string & {});

export const xAmzTargetGetDistributionBundlesSchema: EnumSchema<XAmzTargetGetDistributionBundles> =
  s.enumOf<XAmzTargetGetDistributionBundles>(XAmzTargetGetDistributionBundles);
