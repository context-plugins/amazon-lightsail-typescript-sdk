import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric returned. */
export const MetricNameGetBucketMetricDataResult = {
  BucketSizeBytes: "BucketSizeBytes",
  NumberOfObjects: "NumberOfObjects",
} as const;
export type MetricNameGetBucketMetricDataResult =
  | (typeof MetricNameGetBucketMetricDataResult)[keyof typeof MetricNameGetBucketMetricDataResult]
  | (string & {});

export const metricNameGetBucketMetricDataResultSchema: EnumSchema<MetricNameGetBucketMetricDataResult> =
  s.enumOf<MetricNameGetBucketMetricDataResult>(MetricNameGetBucketMetricDataResult);
