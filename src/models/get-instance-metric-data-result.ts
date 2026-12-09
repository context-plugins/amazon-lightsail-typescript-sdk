import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatapointSchema, type MetricDatapoint } from "./metric-datapoint.js";
import {
  metricNameGetInstanceMetricDataResultSchema,
  type MetricNameGetInstanceMetricDataResult,
} from "./metric-name-get-instance-metric-data-result.js";

export type GetInstanceMetricDataResult = {
  /** The name of the metric returned. */
  metricName?: MetricNameGetInstanceMetricDataResult;
  /** An array of objects that describe the metric data returned. */
  metricData?: MetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceMetricDataResultSchema: Schema<GetInstanceMetricDataResult> =
  s.object<GetInstanceMetricDataResult>(
    {
      metricName: s.optional(s.lazy(() => metricNameGetInstanceMetricDataResultSchema)),
      metricData: s.optional(s.array(s.lazy(() => metricDatapointSchema))),
    },
    { additionalProperties: s.json() },
  );
