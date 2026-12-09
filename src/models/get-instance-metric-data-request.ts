import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricNameAmazonLightsailInstancesApiSchema,
  type MetricNameAmazonLightsailInstancesApi,
} from "./metric-name-amazon-lightsail-instances-api.js";
import {
  statisticAmazonLightsailBucketsApiSchema,
  type StatisticAmazonLightsailBucketsApi,
} from "./statistic-amazon-lightsail-buckets-api.js";
import {
  unitAmazonLightsailInstancesApiSchema,
  type UnitAmazonLightsailInstancesApi,
} from "./unit-amazon-lightsail-instances-api.js";

export type GetInstanceMetricDataRequest = {
  /** The name of the instance for which you want to get metrics data. */
  instanceName: string;
  /**
   * The metric for which you want to return information. Valid instance metric names are listed
   * below, along with the most useful statistics to include in your request, and the published unit
   * value. BurstCapacityPercentage - The percentage of CPU performance available for your instance
   * to burst above its baseline. Your instance continuously accrues and consumes burst capacity.
   * Burst capacity stops accruing when your instance's BurstCapacityPercentage reaches 100%. For
   * more information, see Viewing instance burst capacity in Amazon Lightsail. Statistics: The most
   * useful statistics are Maximum and A
   */
  metricName: MetricNameAmazonLightsailInstancesApi;
  /**
   * The granularity, in seconds, of the returned data points. The StatusCheckFailed,
   * StatusCheckFailed_Instance, and StatusCheckFailed_System instance metric data is available in
   * 1-minute (60 seconds) granularity. All other instance metric data is available in 5-minute (300
   * seconds) granularity.
   */
  period: number;
  /** The start time of the time period. */
  startTime: Date;
  /** The end time of the time period. */
  endTime: Date;
  /**
   * The unit for the metric data request. Valid units depend on the metric data being requested.
   * For the valid units to specify with each available metric, see the metricName parameter.
   */
  unit: UnitAmazonLightsailInstancesApi;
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

export const getInstanceMetricDataRequestSchema: Schema<GetInstanceMetricDataRequest> =
  s.object<GetInstanceMetricDataRequest>(
    {
      instanceName: s.string(),
      metricName: metricNameAmazonLightsailInstancesApiSchema,
      period: s.int(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      unit: unitAmazonLightsailInstancesApiSchema,
      statistics: s.array(s.lazy(() => statisticAmazonLightsailBucketsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
