import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric returned. */
export const MetricNameGetContainerServiceMetricDataResult = {
  CpuUtilization: "CPUUtilization",
  MemoryUtilization: "MemoryUtilization",
} as const;
export type MetricNameGetContainerServiceMetricDataResult =
  | (typeof MetricNameGetContainerServiceMetricDataResult)[keyof typeof MetricNameGetContainerServiceMetricDataResult]
  | (string & {});

export const metricNameGetContainerServiceMetricDataResultSchema: EnumSchema<MetricNameGetContainerServiceMetricDataResult> =
  s.enumOf<MetricNameGetContainerServiceMetricDataResult>(MetricNameGetContainerServiceMetricDataResult);
