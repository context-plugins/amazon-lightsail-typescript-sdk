import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric returned. */
export const MetricNameGetRelationalDatabaseMetricDataResult = {
  CpuUtilization: "CPUUtilization",
  DatabaseConnections: "DatabaseConnections",
  DiskQueueDepth: "DiskQueueDepth",
  FreeStorageSpace: "FreeStorageSpace",
  NetworkReceiveThroughput: "NetworkReceiveThroughput",
  NetworkTransmitThroughput: "NetworkTransmitThroughput",
  FreeableMemory: "FreeableMemory",
  SwapUsage: "SwapUsage",
} as const;
export type MetricNameGetRelationalDatabaseMetricDataResult =
  | (typeof MetricNameGetRelationalDatabaseMetricDataResult)[keyof typeof MetricNameGetRelationalDatabaseMetricDataResult]
  | (string & {});

export const metricNameGetRelationalDatabaseMetricDataResultSchema: EnumSchema<MetricNameGetRelationalDatabaseMetricDataResult> =
  s.enumOf<MetricNameGetRelationalDatabaseMetricDataResult>(MetricNameGetRelationalDatabaseMetricDataResult);
