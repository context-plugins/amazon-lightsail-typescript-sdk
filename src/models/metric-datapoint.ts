import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitMetricDatapointSchema, type UnitMetricDatapoint } from "./unit-metric-datapoint.js";

export type MetricDatapoint = {
  /** The average. */
  average?: number;
  /** The maximum. */
  maximum?: number;
  /** The minimum. */
  minimum?: number;
  /** The sample count. */
  sampleCount?: number;
  /** The sum. */
  sum?: number;
  /** The timestamp (1479816991.349). */
  timestamp?: Date;
  /** The unit. */
  unit?: UnitMetricDatapoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDatapointSchema: Schema<MetricDatapoint> = s.object<MetricDatapoint>(
  {
    average: s.optional(s.float64()),
    maximum: s.optional(s.float64()),
    minimum: s.optional(s.float64()),
    sampleCount: s.optional(s.float64()),
    sum: s.optional(s.float64()),
    timestamp: s.optional(s.dateTime()),
    unit: s.optional(s.lazy(() => unitMetricDatapointSchema)),
  },
  { additionalProperties: s.json() },
);
