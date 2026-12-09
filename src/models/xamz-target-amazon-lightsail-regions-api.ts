import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailRegionsApi = {
  Lightsail20161128GetRegions: "Lightsail_20161128.GetRegions",
} as const;
export type XAmzTargetAmazonLightsailRegionsApi =
  | (typeof XAmzTargetAmazonLightsailRegionsApi)[keyof typeof XAmzTargetAmazonLightsailRegionsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailRegionsApiSchema: EnumSchema<XAmzTargetAmazonLightsailRegionsApi> =
  s.enumOf<XAmzTargetAmazonLightsailRegionsApi>(XAmzTargetAmazonLightsailRegionsApi);
