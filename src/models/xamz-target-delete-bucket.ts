import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBucket = {
  Lightsail20161128DeleteBucket: "Lightsail_20161128.DeleteBucket",
} as const;
export type XAmzTargetDeleteBucket =
  | (typeof XAmzTargetDeleteBucket)[keyof typeof XAmzTargetDeleteBucket]
  | (string & {});

export const xAmzTargetDeleteBucketSchema: EnumSchema<XAmzTargetDeleteBucket> =
  s.enumOf<XAmzTargetDeleteBucket>(XAmzTargetDeleteBucket);
