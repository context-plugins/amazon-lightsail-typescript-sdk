import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBucket = {
  Lightsail20161128UpdateBucket: "Lightsail_20161128.UpdateBucket",
} as const;
export type XAmzTargetUpdateBucket =
  | (typeof XAmzTargetUpdateBucket)[keyof typeof XAmzTargetUpdateBucket]
  | (string & {});

export const xAmzTargetUpdateBucketSchema: EnumSchema<XAmzTargetUpdateBucket> =
  s.enumOf<XAmzTargetUpdateBucket>(XAmzTargetUpdateBucket);
