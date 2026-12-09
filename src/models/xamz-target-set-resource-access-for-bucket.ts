import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetResourceAccessForBucket = {
  Lightsail20161128SetResourceAccessForBucket: "Lightsail_20161128.SetResourceAccessForBucket",
} as const;
export type XAmzTargetSetResourceAccessForBucket =
  | (typeof XAmzTargetSetResourceAccessForBucket)[keyof typeof XAmzTargetSetResourceAccessForBucket]
  | (string & {});

export const xAmzTargetSetResourceAccessForBucketSchema: EnumSchema<XAmzTargetSetResourceAccessForBucket> =
  s.enumOf<XAmzTargetSetResourceAccessForBucket>(XAmzTargetSetResourceAccessForBucket);
