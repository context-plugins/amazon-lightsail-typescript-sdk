import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric associated with the alarm. */
export const MetricName = {
  CpuUtilization: "CPUUtilization",
  NetworkIn: "NetworkIn",
  NetworkOut: "NetworkOut",
  StatusCheckFailed: "StatusCheckFailed",
  StatusCheckFailedInstance: "StatusCheckFailed_Instance",
  StatusCheckFailedSystem: "StatusCheckFailed_System",
  ClientTlsNegotiationErrorCount: "ClientTLSNegotiationErrorCount",
  HealthyHostCount: "HealthyHostCount",
  UnhealthyHostCount: "UnhealthyHostCount",
  HttpCodeLb4XxCount: "HTTPCode_LB_4XX_Count",
  HttpCodeLb5XxCount: "HTTPCode_LB_5XX_Count",
  HttpCodeInstance2XxCount: "HTTPCode_Instance_2XX_Count",
  HttpCodeInstance3XxCount: "HTTPCode_Instance_3XX_Count",
  HttpCodeInstance4XxCount: "HTTPCode_Instance_4XX_Count",
  HttpCodeInstance5XxCount: "HTTPCode_Instance_5XX_Count",
  InstanceResponseTime: "InstanceResponseTime",
  RejectedConnectionCount: "RejectedConnectionCount",
  RequestCount: "RequestCount",
  DatabaseConnections: "DatabaseConnections",
  DiskQueueDepth: "DiskQueueDepth",
  FreeStorageSpace: "FreeStorageSpace",
  NetworkReceiveThroughput: "NetworkReceiveThroughput",
  NetworkTransmitThroughput: "NetworkTransmitThroughput",
  FreeableMemory: "FreeableMemory",
  SwapUsage: "SwapUsage",
  BurstCapacityTime: "BurstCapacityTime",
  BurstCapacityPercentage: "BurstCapacityPercentage",
  DiskReadOps: "DiskReadOps",
  DiskWriteOps: "DiskWriteOps",
  DiskReadBytes: "DiskReadBytes",
  DiskWriteBytes: "DiskWriteBytes",
  DiskTotalReadTime: "DiskTotalReadTime",
  DiskTotalWriteTime: "DiskTotalWriteTime",
  DiskQueueLength: "DiskQueueLength",
} as const;
export type MetricName = (typeof MetricName)[keyof typeof MetricName] | (string & {});

export const metricNameSchema: EnumSchema<MetricName> = s.enumOf<MetricName>(MetricName);
