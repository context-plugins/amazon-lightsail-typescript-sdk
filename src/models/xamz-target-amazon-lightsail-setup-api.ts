import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailSetupApi = {
  Lightsail20161128GetSetupHistory: "Lightsail_20161128.GetSetupHistory",
} as const;
export type XAmzTargetAmazonLightsailSetupApi =
  | (typeof XAmzTargetAmazonLightsailSetupApi)[keyof typeof XAmzTargetAmazonLightsailSetupApi]
  | (string & {});

export const xAmzTargetAmazonLightsailSetupApiSchema: EnumSchema<XAmzTargetAmazonLightsailSetupApi> =
  s.enumOf<XAmzTargetAmazonLightsailSetupApi>(XAmzTargetAmazonLightsailSetupApi);
