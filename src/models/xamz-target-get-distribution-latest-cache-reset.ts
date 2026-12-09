import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDistributionLatestCacheReset = {
  Lightsail20161128GetDistributionLatestCacheReset: "Lightsail_20161128.GetDistributionLatestCacheReset",
} as const;
export type XAmzTargetGetDistributionLatestCacheReset =
  | (typeof XAmzTargetGetDistributionLatestCacheReset)[keyof typeof XAmzTargetGetDistributionLatestCacheReset]
  | (string & {});

export const xAmzTargetGetDistributionLatestCacheResetSchema: EnumSchema<XAmzTargetGetDistributionLatestCacheReset> =
  s.enumOf<XAmzTargetGetDistributionLatestCacheReset>(XAmzTargetGetDistributionLatestCacheReset);
