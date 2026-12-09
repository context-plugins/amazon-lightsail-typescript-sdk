import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBucketAccessKey = {
  Lightsail20161128DeleteBucketAccessKey: "Lightsail_20161128.DeleteBucketAccessKey",
} as const;
export type XAmzTargetDeleteBucketAccessKey =
  | (typeof XAmzTargetDeleteBucketAccessKey)[keyof typeof XAmzTargetDeleteBucketAccessKey]
  | (string & {});

export const xAmzTargetDeleteBucketAccessKeySchema: EnumSchema<XAmzTargetDeleteBucketAccessKey> =
  s.enumOf<XAmzTargetDeleteBucketAccessKey>(XAmzTargetDeleteBucketAccessKey);
