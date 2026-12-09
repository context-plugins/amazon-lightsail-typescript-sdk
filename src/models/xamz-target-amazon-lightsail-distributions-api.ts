import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailDistributionsApi = {
  Lightsail20161128CreateDistribution: "Lightsail_20161128.CreateDistribution",
} as const;
export type XAmzTargetAmazonLightsailDistributionsApi =
  | (typeof XAmzTargetAmazonLightsailDistributionsApi)[keyof typeof XAmzTargetAmazonLightsailDistributionsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailDistributionsApiSchema: EnumSchema<XAmzTargetAmazonLightsailDistributionsApi> =
  s.enumOf<XAmzTargetAmazonLightsailDistributionsApi>(XAmzTargetAmazonLightsailDistributionsApi);
