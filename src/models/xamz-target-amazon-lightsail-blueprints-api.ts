import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailBlueprintsApi = {
  Lightsail20161128GetBlueprints: "Lightsail_20161128.GetBlueprints",
} as const;
export type XAmzTargetAmazonLightsailBlueprintsApi =
  | (typeof XAmzTargetAmazonLightsailBlueprintsApi)[keyof typeof XAmzTargetAmazonLightsailBlueprintsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailBlueprintsApiSchema: EnumSchema<XAmzTargetAmazonLightsailBlueprintsApi> =
  s.enumOf<XAmzTargetAmazonLightsailBlueprintsApi>(XAmzTargetAmazonLightsailBlueprintsApi);
