import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBucketBundle = {
  Lightsail20161128UpdateBucketBundle: "Lightsail_20161128.UpdateBucketBundle",
} as const;
export type XAmzTargetUpdateBucketBundle =
  | (typeof XAmzTargetUpdateBucketBundle)[keyof typeof XAmzTargetUpdateBucketBundle]
  | (string & {});

export const xAmzTargetUpdateBucketBundleSchema: EnumSchema<XAmzTargetUpdateBucketBundle> =
  s.enumOf<XAmzTargetUpdateBucketBundle>(XAmzTargetUpdateBucketBundle);
