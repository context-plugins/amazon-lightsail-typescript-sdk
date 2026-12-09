import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailBundlesApi = {
  Lightsail20161128GetBundles: "Lightsail_20161128.GetBundles",
} as const;
export type XAmzTargetAmazonLightsailBundlesApi =
  | (typeof XAmzTargetAmazonLightsailBundlesApi)[keyof typeof XAmzTargetAmazonLightsailBundlesApi]
  | (string & {});

export const xAmzTargetAmazonLightsailBundlesApiSchema: EnumSchema<XAmzTargetAmazonLightsailBundlesApi> =
  s.enumOf<XAmzTargetAmazonLightsailBundlesApi>(XAmzTargetAmazonLightsailBundlesApi);
