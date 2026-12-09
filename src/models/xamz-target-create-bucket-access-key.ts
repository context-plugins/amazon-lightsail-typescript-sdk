import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateBucketAccessKey = {
  Lightsail20161128CreateBucketAccessKey: "Lightsail_20161128.CreateBucketAccessKey",
} as const;
export type XAmzTargetCreateBucketAccessKey =
  | (typeof XAmzTargetCreateBucketAccessKey)[keyof typeof XAmzTargetCreateBucketAccessKey]
  | (string & {});

export const xAmzTargetCreateBucketAccessKeySchema: EnumSchema<XAmzTargetCreateBucketAccessKey> =
  s.enumOf<XAmzTargetCreateBucketAccessKey>(XAmzTargetCreateBucketAccessKey);
