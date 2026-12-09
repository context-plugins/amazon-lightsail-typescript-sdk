import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricNameAmazonLightsailDistributionsApiSchema,
  type MetricNameAmazonLightsailDistributionsApi,
} from "./metric-name-amazon-lightsail-distributions-api.js";
import {
  statisticAmazonLightsailBucketsApiSchema,
  type StatisticAmazonLightsailBucketsApi,
} from "./statistic-amazon-lightsail-buckets-api.js";
import {
  unitAmazonLightsailBucketsApiSchema,
  type UnitAmazonLightsailBucketsApi,
} from "./unit-amazon-lightsail-buckets-api.js";

export type GetDistributionMetricDataRequest = {
  /**
   * The name of the distribution for which to get metric data. Use the GetDistributions action to
   * get a list of distribution names that you can specify.
   */
  distributionName: string;
  /**
   * The metric for which you want to return information. Valid distribution metric names are listed
   * below, along with the most useful statistics to include in your request, and the published unit
   * value. Requests - The total number of viewer requests received by your Lightsail distribution,
   * for all HTTP methods, and for both HTTP and HTTPS requests. Statistics: The most useful
   * statistic is Sum. Unit: The published unit is None. BytesDownloaded - The number of bytes
   * downloaded by viewers for GET, HEAD, and OPTIONS requests. Statistics: The most useful
   * statistic is Sum. Unit: The published unit is No
   */
  metricName: MetricNameAmazonLightsailDistributionsApi;
  /**
   * The start of the time interval for which to get metric data. Constraints: Specified in
   * Coordinated Universal Time (UTC). Specified in the Unix time format. For example, if you wish
   * to use a start time of October 1, 2018, at 8 PM UTC, specify 1538424000 as the start time. You
   * can convert a human-friendly time to Unix time format using a converter like Epoch converter.
   */
  startTime: Date;
  /**
   * The end of the time interval for which to get metric data. Constraints: Specified in
   * Coordinated Universal Time (UTC). Specified in the Unix time format. For example, if you wish
   * to use an end time of October 1, 2018, at 9 PM UTC, specify 1538427600 as the end time. You can
   * convert a human-friendly time to Unix time format using a converter like Epoch converter.
   */
  endTime: Date;
  /** The granularity, in seconds, for the metric data points that will be returned. */
  period: number;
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

export const getDistributionMetricDataRequestSchema: Schema<GetDistributionMetricDataRequest> =
  s.object<GetDistributionMetricDataRequest>(
    {
      distributionName: s.string(),
      metricName: metricNameAmazonLightsailDistributionsApiSchema,
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      period: s.int(),
      unit: unitAmazonLightsailBucketsApiSchema,
      statistics: s.array(s.lazy(() => statisticAmazonLightsailBucketsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
