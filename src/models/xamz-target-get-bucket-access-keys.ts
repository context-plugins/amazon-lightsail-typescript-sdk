import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBucketAccessKeys = {
  Lightsail20161128GetBucketAccessKeys: "Lightsail_20161128.GetBucketAccessKeys",
} as const;
export type XAmzTargetGetBucketAccessKeys =
  | (typeof XAmzTargetGetBucketAccessKeys)[keyof typeof XAmzTargetGetBucketAccessKeys]
  | (string & {});

export const xAmzTargetGetBucketAccessKeysSchema: EnumSchema<XAmzTargetGetBucketAccessKeys> =
  s.enumOf<XAmzTargetGetBucketAccessKeys>(XAmzTargetGetBucketAccessKeys);
