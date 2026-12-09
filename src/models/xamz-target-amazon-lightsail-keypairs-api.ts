import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailKeypairsApi = {
  Lightsail20161128CreateKeyPair: "Lightsail_20161128.CreateKeyPair",
} as const;
export type XAmzTargetAmazonLightsailKeypairsApi =
  | (typeof XAmzTargetAmazonLightsailKeypairsApi)[keyof typeof XAmzTargetAmazonLightsailKeypairsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailKeypairsApiSchema: EnumSchema<XAmzTargetAmazonLightsailKeypairsApi> =
  s.enumOf<XAmzTargetAmazonLightsailKeypairsApi>(XAmzTargetAmazonLightsailKeypairsApi);
