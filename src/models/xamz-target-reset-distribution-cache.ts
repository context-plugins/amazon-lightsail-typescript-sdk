import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetResetDistributionCache = {
  Lightsail20161128ResetDistributionCache: "Lightsail_20161128.ResetDistributionCache",
} as const;
export type XAmzTargetResetDistributionCache =
  | (typeof XAmzTargetResetDistributionCache)[keyof typeof XAmzTargetResetDistributionCache]
  | (string & {});

export const xAmzTargetResetDistributionCacheSchema: EnumSchema<XAmzTargetResetDistributionCache> =
  s.enumOf<XAmzTargetResetDistributionCache>(XAmzTargetResetDistributionCache);
