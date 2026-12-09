import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatapointSchema, type MetricDatapoint } from "./metric-datapoint.js";
import {
  metricNameGetLoadBalancerMetricDataResultSchema,
  type MetricNameGetLoadBalancerMetricDataResult,
} from "./metric-name-get-load-balancer-metric-data-result.js";

export type GetLoadBalancerMetricDataResult = {
  /** The name of the metric returned. */
  metricName?: MetricNameGetLoadBalancerMetricDataResult;
  /** An array of objects that describe the metric data returned. */
  metricData?: MetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancerMetricDataResultSchema: Schema<GetLoadBalancerMetricDataResult> =
  s.object<GetLoadBalancerMetricDataResult>(
    {
      metricName: s.optional(s.lazy(() => metricNameGetLoadBalancerMetricDataResultSchema)),
      metricData: s.optional(s.array(s.lazy(() => metricDatapointSchema))),
    },
    { additionalProperties: s.json() },
  );
