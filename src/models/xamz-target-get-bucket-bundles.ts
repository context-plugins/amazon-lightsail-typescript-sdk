import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBucketBundles = {
  Lightsail20161128GetBucketBundles: "Lightsail_20161128.GetBucketBundles",
} as const;
export type XAmzTargetGetBucketBundles =
  | (typeof XAmzTargetGetBucketBundles)[keyof typeof XAmzTargetGetBucketBundles]
  | (string & {});

export const xAmzTargetGetBucketBundlesSchema: EnumSchema<XAmzTargetGetBucketBundles> =
  s.enumOf<XAmzTargetGetBucketBundles>(XAmzTargetGetBucketBundles);
