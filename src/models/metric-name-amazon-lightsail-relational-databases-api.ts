import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric for which you want to return information. Valid relational database metric names are
 * listed below, along with the most useful statistics to include in your request, and the published
 * unit value. All relational database metric data is available in 1-minute (60 seconds)
 * granularity. CPUUtilization - The percentage of CPU utilization currently in use on the database.
 * Statistics: The most useful statistics are Maximum and Average. Unit: The published unit is
 * Percent. DatabaseConnections - The number of database connections in use. Statistics: The most
 * useful statistics are Maximum and S
 */
export const MetricNameAmazonLightsailRelationalDatabasesApi = {
  CpuUtilization: "CPUUtilization",
  DatabaseConnections: "DatabaseConnections",
  DiskQueueDepth: "DiskQueueDepth",
  FreeStorageSpace: "FreeStorageSpace",
  NetworkReceiveThroughput: "NetworkReceiveThroughput",
  NetworkTransmitThroughput: "NetworkTransmitThroughput",
  FreeableMemory: "FreeableMemory",
  SwapUsage: "SwapUsage",
} as const;
export type MetricNameAmazonLightsailRelationalDatabasesApi =
  | (typeof MetricNameAmazonLightsailRelationalDatabasesApi)[keyof typeof MetricNameAmazonLightsailRelationalDatabasesApi]
  | (string & {});

export const metricNameAmazonLightsailRelationalDatabasesApiSchema: EnumSchema<MetricNameAmazonLightsailRelationalDatabasesApi> =
  s.enumOf<MetricNameAmazonLightsailRelationalDatabasesApi>(MetricNameAmazonLightsailRelationalDatabasesApi);
