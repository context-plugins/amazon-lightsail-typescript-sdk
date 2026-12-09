import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the metric to associate with the alarm. You can configure up to two alarms per
 * metric. The following metrics are available for each resource type: Instances:
 * BurstCapacityPercentage, BurstCapacityTime, CPUUtilization, NetworkIn, NetworkOut,
 * StatusCheckFailed, StatusCheckFailed_Instance, StatusCheckFailed_System, DiskReadOps,
 * DiskWriteOps, DiskReadBytes, DiskWriteBytes, DiskTotalReadTime, DiskTotalWriteTime, and
 * DiskQueueLength. Load balancers: ClientTLSNegotiationErrorCount, HealthyHostCount,
 * UnhealthyHostCount, HTTPCode_LB_4XX_Count, HTTPCode_LB_5XX_Count, HTTPCode_Instance_2XX_Co
 */
export const MetricNamePutAlarmRequest = {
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
export type MetricNamePutAlarmRequest =
  | (typeof MetricNamePutAlarmRequest)[keyof typeof MetricNamePutAlarmRequest]
  | (string & {});

export const metricNamePutAlarmRequestSchema: EnumSchema<MetricNamePutAlarmRequest> =
  s.enumOf<MetricNamePutAlarmRequest>(MetricNamePutAlarmRequest);
