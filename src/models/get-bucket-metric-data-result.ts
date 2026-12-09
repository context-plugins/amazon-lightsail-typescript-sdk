import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatapointSchema, type MetricDatapoint } from "./metric-datapoint.js";
import {
  metricNameGetBucketMetricDataResultSchema,
  type MetricNameGetBucketMetricDataResult,
} from "./metric-name-get-bucket-metric-data-result.js";

export type GetBucketMetricDataResult = {
  /** The name of the metric returned. */
  metricName?: MetricNameGetBucketMetricDataResult;
  /** An array of objects that describe the metric data returned. */
  metricData?: MetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketMetricDataResultSchema: Schema<GetBucketMetricDataResult> =
  s.object<GetBucketMetricDataResult>(
    {
      metricName: s.optional(s.lazy(() => metricNameGetBucketMetricDataResultSchema)),
      metricData: s.optional(s.array(s.lazy(() => metricDatapointSchema))),
    },
    { additionalProperties: s.json() },
  );
