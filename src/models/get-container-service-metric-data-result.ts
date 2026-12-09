import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatapointSchema, type MetricDatapoint } from "./metric-datapoint.js";
import {
  metricNameGetContainerServiceMetricDataResultSchema,
  type MetricNameGetContainerServiceMetricDataResult,
} from "./metric-name-get-container-service-metric-data-result.js";

export type GetContainerServiceMetricDataResult = {
  /** The name of the metric returned. */
  metricName?: MetricNameGetContainerServiceMetricDataResult;
  /** An array of objects that describe the metric data returned. */
  metricData?: MetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerServiceMetricDataResultSchema: Schema<GetContainerServiceMetricDataResult> =
  s.object<GetContainerServiceMetricDataResult>(
    {
      metricName: s.optional(s.lazy(() => metricNameGetContainerServiceMetricDataResultSchema)),
      metricData: s.optional(s.array(s.lazy(() => metricDatapointSchema))),
    },
    { additionalProperties: s.json() },
  );
