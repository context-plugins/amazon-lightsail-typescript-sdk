import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricNameAmazonLightsailBucketsApiSchema,
  type MetricNameAmazonLightsailBucketsApi,
} from "./metric-name-amazon-lightsail-buckets-api.js";
import {
  statisticAmazonLightsailBucketsApiSchema,
  type StatisticAmazonLightsailBucketsApi,
} from "./statistic-amazon-lightsail-buckets-api.js";
import {
  unitAmazonLightsailBucketsApiSchema,
  type UnitAmazonLightsailBucketsApi,
} from "./unit-amazon-lightsail-buckets-api.js";

export type GetBucketMetricDataRequest = {
  /** The name of the bucket for which to get metric data. */
  bucketName: string;
  /**
   * The metric for which you want to return information. Valid bucket metric names are listed
   * below, along with the most useful statistics to include in your request, and the published unit
   * value. These bucket metrics are reported once per day. BucketSizeBytes - The amount of data in
   * bytes stored in a bucket. This value is calculated by summing the size of all objects in the
   * bucket (including object versions), including the size of all parts for all incomplete
   * multipart uploads to the bucket. Statistics: The most useful statistic is Maximum. Unit: The
   * published unit is Bytes. NumberOfObjects - The
   */
  metricName: MetricNameAmazonLightsailBucketsApi;
  /** The timestamp indicating the earliest data to be returned. */
  startTime: Date;
  /** The timestamp indicating the latest data to be returned. */
  endTime: Date;
  /**
   * The granularity, in seconds, of the returned data points. Bucket storage metrics are reported
   * once per day. Therefore, you should specify a period of 86400 seconds, which is the number of
   * seconds in a day.
   */
  period: number;
  /**
   * The statistic for the metric. The following statistics are available: Minimum - The lowest
   * value observed during the specified period. Use this value to determine low volumes of activity
   * for your application. Maximum - The highest value observed during the specified period. Use
   * this value to determine high volumes of activity for your application. Sum - The sum of all
   * values submitted for the matching metric. You can use this statistic to determine the total
   * volume of a metric. Average - The value of Sum / SampleCount during the specified period. By
   * comparing this statistic with the Minimum an
   */
  statistics: StatisticAmazonLightsailBucketsApi[];
  /**
   * The unit for the metric data request. Valid units depend on the metric data being requested.
   * For the valid units with each available metric, see the metricName parameter.
   */
  unit: UnitAmazonLightsailBucketsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketMetricDataRequestSchema: Schema<GetBucketMetricDataRequest> =
  s.object<GetBucketMetricDataRequest>(
    {
      bucketName: s.string(),
      metricName: metricNameAmazonLightsailBucketsApiSchema,
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      period: s.int(),
      statistics: s.array(s.lazy(() => statisticAmazonLightsailBucketsApiSchema)),
      unit: unitAmazonLightsailBucketsApiSchema,
    },
    { additionalProperties: s.json() },
  );
