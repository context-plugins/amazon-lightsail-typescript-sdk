import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricNameAmazonLightsailContainerServicesApiSchema,
  type MetricNameAmazonLightsailContainerServicesApi,
} from "./metric-name-amazon-lightsail-container-services-api.js";
import {
  statisticAmazonLightsailBucketsApiSchema,
  type StatisticAmazonLightsailBucketsApi,
} from "./statistic-amazon-lightsail-buckets-api.js";

export type GetContainerServiceMetricDataRequest = {
  /** The name of the container service for which to get metric data. */
  serviceName: string;
  /**
   * The metric for which you want to return information. Valid container service metric names are
   * listed below, along with the most useful statistics to include in your request, and the
   * published unit value. CPUUtilization - The average percentage of compute units that are
   * currently in use across all nodes of the container service. This metric identifies the
   * processing power required to run containers on each node of the container service. Statistics:
   * The most useful statistics are Maximum and Average. Unit: The published unit is Percent.
   * MemoryUtilization - The average percentage of available mem
   */
  metricName: MetricNameAmazonLightsailContainerServicesApi;
  /** The start time of the time period. */
  startTime: Date;
  /** The end time of the time period. */
  endTime: Date;
  /**
   * The granularity, in seconds, of the returned data points. All container service metric data is
   * available in 5-minute (300 seconds) granularity.
   */
  period: number;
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

export const getContainerServiceMetricDataRequestSchema: Schema<GetContainerServiceMetricDataRequest> =
  s.object<GetContainerServiceMetricDataRequest>(
    {
      serviceName: s.string(),
      metricName: metricNameAmazonLightsailContainerServicesApiSchema,
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      period: s.int(),
      statistics: s.array(s.lazy(() => statisticAmazonLightsailBucketsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
