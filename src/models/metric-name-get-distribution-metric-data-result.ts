import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric returned. */
export const MetricNameGetDistributionMetricDataResult = {
  Requests: "Requests",
  BytesDownloaded: "BytesDownloaded",
  BytesUploaded: "BytesUploaded",
  TotalErrorRate: "TotalErrorRate",
  Http4XxErrorRate: "Http4xxErrorRate",
  Http5XxErrorRate: "Http5xxErrorRate",
  WafAllowedRequests: "WafAllowedRequests",
  WafBlockedRequests: "WafBlockedRequests",
} as const;
export type MetricNameGetDistributionMetricDataResult =
  | (typeof MetricNameGetDistributionMetricDataResult)[keyof typeof MetricNameGetDistributionMetricDataResult]
  | (string & {});

export const metricNameGetDistributionMetricDataResultSchema: EnumSchema<MetricNameGetDistributionMetricDataResult> =
  s.enumOf<MetricNameGetDistributionMetricDataResult>(MetricNameGetDistributionMetricDataResult);
