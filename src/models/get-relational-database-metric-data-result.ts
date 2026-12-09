import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDatapointSchema, type MetricDatapoint } from "./metric-datapoint.js";
import {
  metricNameGetRelationalDatabaseMetricDataResultSchema,
  type MetricNameGetRelationalDatabaseMetricDataResult,
} from "./metric-name-get-relational-database-metric-data-result.js";

export type GetRelationalDatabaseMetricDataResult = {
  /** The name of the metric returned. */
  metricName?: MetricNameGetRelationalDatabaseMetricDataResult;
  /** An array of objects that describe the metric data returned. */
  metricData?: MetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseMetricDataResultSchema: Schema<GetRelationalDatabaseMetricDataResult> =
  s.object<GetRelationalDatabaseMetricDataResult>(
    {
      metricName: s.optional(s.lazy(() => metricNameGetRelationalDatabaseMetricDataResultSchema)),
      metricData: s.optional(s.array(s.lazy(() => metricDatapointSchema))),
    },
    { additionalProperties: s.json() },
  );
