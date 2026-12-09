import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBuckets = {
  Lightsail20161128GetBuckets: "Lightsail_20161128.GetBuckets",
} as const;
export type XAmzTargetGetBuckets =
  | (typeof XAmzTargetGetBuckets)[keyof typeof XAmzTargetGetBuckets]
  | (string & {});

export const xAmzTargetGetBucketsSchema: EnumSchema<XAmzTargetGetBuckets> =
  s.enumOf<XAmzTargetGetBuckets>(XAmzTargetGetBuckets);
