import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBucketMetricData = {
  Lightsail20161128GetBucketMetricData: "Lightsail_20161128.GetBucketMetricData",
} as const;
export type XAmzTargetGetBucketMetricData =
  | (typeof XAmzTargetGetBucketMetricData)[keyof typeof XAmzTargetGetBucketMetricData]
  | (string & {});

export const xAmzTargetGetBucketMetricDataSchema: EnumSchema<XAmzTargetGetBucketMetricData> =
  s.enumOf<XAmzTargetGetBucketMetricData>(XAmzTargetGetBucketMetricData);
