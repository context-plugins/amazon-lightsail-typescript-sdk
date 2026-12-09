import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailBucketsApi = {
  Lightsail20161128CreateBucket: "Lightsail_20161128.CreateBucket",
} as const;
export type XAmzTargetAmazonLightsailBucketsApi =
  | (typeof XAmzTargetAmazonLightsailBucketsApi)[keyof typeof XAmzTargetAmazonLightsailBucketsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailBucketsApiSchema: EnumSchema<XAmzTargetAmazonLightsailBucketsApi> =
  s.enumOf<XAmzTargetAmazonLightsailBucketsApi>(XAmzTargetAmazonLightsailBucketsApi);
