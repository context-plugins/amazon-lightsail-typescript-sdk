import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailCostEstimateApi = {
  Lightsail20161128GetCostEstimate: "Lightsail_20161128.GetCostEstimate",
} as const;
export type XAmzTargetAmazonLightsailCostEstimateApi =
  | (typeof XAmzTargetAmazonLightsailCostEstimateApi)[keyof typeof XAmzTargetAmazonLightsailCostEstimateApi]
  | (string & {});

export const xAmzTargetAmazonLightsailCostEstimateApiSchema: EnumSchema<XAmzTargetAmazonLightsailCostEstimateApi> =
  s.enumOf<XAmzTargetAmazonLightsailCostEstimateApi>(XAmzTargetAmazonLightsailCostEstimateApi);
