import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric for which you want to return information. Valid instance metric names are listed
 * below, along with the most useful statistics to include in your request, and the published unit
 * value. BurstCapacityPercentage - The percentage of CPU performance available for your instance to
 * burst above its baseline. Your instance continuously accrues and consumes burst capacity. Burst
 * capacity stops accruing when your instance's BurstCapacityPercentage reaches 100%. For more
 * information, see Viewing instance burst capacity in Amazon Lightsail. Statistics: The most useful
 * statistics are Maximum and A
 */
export const MetricNameAmazonLightsailInstancesApi = {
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
export type MetricNameAmazonLightsailInstancesApi =
  | (typeof MetricNameAmazonLightsailInstancesApi)[keyof typeof MetricNameAmazonLightsailInstancesApi]
  | (string & {});

export const metricNameAmazonLightsailInstancesApiSchema: EnumSchema<MetricNameAmazonLightsailInstancesApi> =
  s.enumOf<MetricNameAmazonLightsailInstancesApi>(MetricNameAmazonLightsailInstancesApi);
