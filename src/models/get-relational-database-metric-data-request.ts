import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricNameAmazonLightsailRelationalDatabasesApiSchema,
  type MetricNameAmazonLightsailRelationalDatabasesApi,
} from "./metric-name-amazon-lightsail-relational-databases-api.js";
import {
  statisticAmazonLightsailBucketsApiSchema,
  type StatisticAmazonLightsailBucketsApi,
} from "./statistic-amazon-lightsail-buckets-api.js";
import {
  unitAmazonLightsailBucketsApiSchema,
  type UnitAmazonLightsailBucketsApi,
} from "./unit-amazon-lightsail-buckets-api.js";

export type GetRelationalDatabaseMetricDataRequest = {
  /** The name of your database from which to get metric data. */
  relationalDatabaseName: string;
  /**
   * The metric for which you want to return information. Valid relational database metric names are
   * listed below, along with the most useful statistics to include in your request, and the
   * published unit value. All relational database metric data is available in 1-minute (60 seconds)
   * granularity. CPUUtilization - The percentage of CPU utilization currently in use on the
   * database. Statistics: The most useful statistics are Maximum and Average. Unit: The published
   * unit is Percent. DatabaseConnections - The number of database connections in use. Statistics:
   * The most useful statistics are Maximum and S
   */
  metricName: MetricNameAmazonLightsailRelationalDatabasesApi;
  /**
   * The granularity, in seconds, of the returned data points. All relational database metric data
   * is available in 1-minute (60 seconds) granularity.
   */
  period: number;
  /**
   * The start of the time interval from which to get metric data. Constraints: Specified in
   * Coordinated Universal Time (UTC). Specified in the Unix time format. For example, if you wish
   * to use a start time of October 1, 2018, at 8 PM UTC, then you input 1538424000 as the start
   * time.
   */
  startTime: Date;
  /**
   * The end of the time interval from which to get metric data. Constraints: Specified in
   * Coordinated Universal Time (UTC). Specified in the Unix time format. For example, if you wish
   * to use an end time of October 1, 2018, at 8 PM UTC, then you input 1538424000 as the end time.
   */
  endTime: Date;
  /**
   * The unit for the metric data request. Valid units depend on the metric data being requested.
   * For the valid units with each available metric, see the metricName parameter.
   */
  unit: UnitAmazonLightsailBucketsApi;
  /**
   * The statistic for the metric. The following statistics are available: Minimum - The lowest
   * value observed during the specified period. Use this value to determine low volumes of activity
   * for your application. Maximum - The highest value observed during the specified period. Use
   * this value to determine high volumes of activity for your application. Sum - All values
   * submitted for the matching metric added together. You can use this statistic to determine the
   * total volume of a metric. Average - The value of Sum / SampleCount during the specified period.
   * By comparing this statistic with the Minimu
   */
  statistics: StatisticAmazonLightsailBucketsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseMetricDataRequestSchema: Schema<GetRelationalDatabaseMetricDataRequest> =
  s.object<GetRelationalDatabaseMetricDataRequest>(
    {
      relationalDatabaseName: s.string(),
      metricName: metricNameAmazonLightsailRelationalDatabasesApiSchema,
      period: s.int(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      unit: unitAmazonLightsailBucketsApiSchema,
      statistics: s.array(s.lazy(() => statisticAmazonLightsailBucketsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
