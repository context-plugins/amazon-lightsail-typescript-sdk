import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailTagsApi = {
  Lightsail20161128TagResource: "Lightsail_20161128.TagResource",
} as const;
export type XAmzTargetAmazonLightsailTagsApi =
  | (typeof XAmzTargetAmazonLightsailTagsApi)[keyof typeof XAmzTargetAmazonLightsailTagsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailTagsApiSchema: EnumSchema<XAmzTargetAmazonLightsailTagsApi> =
  s.enumOf<XAmzTargetAmazonLightsailTagsApi>(XAmzTargetAmazonLightsailTagsApi);
