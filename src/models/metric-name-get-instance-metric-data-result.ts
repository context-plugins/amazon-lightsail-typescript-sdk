import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric returned. */
export const MetricNameGetInstanceMetricDataResult = {
  CpuUtilization: "CPUUtilization",
  NetworkIn: "NetworkIn",
  NetworkOut: "NetworkOut",
  StatusCheckFailed: "StatusCheckFailed",
  StatusCheckFailedInstance: "StatusCheckFailed_Instance",
  StatusCheckFailedSystem: "StatusCheckFailed_System",
  BurstCapacityTime: "BurstCapacityTime",
  BurstCapacityPercentage: "BurstCapacityPercentage",
  MetadataNoToken: "MetadataNoToken",
  DiskReadOps: "DiskReadOps",
  DiskWriteOps: "DiskWriteOps",
  DiskReadBytes: "DiskReadBytes",
  DiskWriteBytes: "DiskWriteBytes",
  DiskTotalReadTime: "DiskTotalReadTime",
  DiskTotalWriteTime: "DiskTotalWriteTime",
  DiskQueueLength: "DiskQueueLength",
} as const;
export type MetricNameGetInstanceMetricDataResult =
  | (typeof MetricNameGetInstanceMetricDataResult)[keyof typeof MetricNameGetInstanceMetricDataResult]
  | (string & {});

export const metricNameGetInstanceMetricDataResultSchema: EnumSchema<MetricNameGetInstanceMetricDataResult> =
  s.enumOf<MetricNameGetInstanceMetricDataResult>(MetricNameGetInstanceMetricDataResult);
