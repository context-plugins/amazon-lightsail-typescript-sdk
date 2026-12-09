import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatapointSchema, type MetricDatapoint } from "./metric-datapoint.js";
import {
  metricNameGetDistributionMetricDataResultSchema,
  type MetricNameGetDistributionMetricDataResult,
} from "./metric-name-get-distribution-metric-data-result.js";

export type GetDistributionMetricDataResult = {
  /** The name of the metric returned. */
  metricName?: MetricNameGetDistributionMetricDataResult;
  /** An array of objects that describe the metric data returned. */
  metricData?: MetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionMetricDataResultSchema: Schema<GetDistributionMetricDataResult> =
  s.object<GetDistributionMetricDataResult>(
    {
      metricName: s.optional(s.lazy(() => metricNameGetDistributionMetricDataResultSchema)),
      metricData: s.optional(s.array(s.lazy(() => metricDatapointSchema))),
    },
    { additionalProperties: s.json() },
  );
