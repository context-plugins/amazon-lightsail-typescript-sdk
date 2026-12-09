import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric for which you want to return information. Valid distribution metric names are listed
 * below, along with the most useful statistics to include in your request, and the published unit
 * value. Requests - The total number of viewer requests received by your Lightsail distribution,
 * for all HTTP methods, and for both HTTP and HTTPS requests. Statistics: The most useful statistic
 * is Sum. Unit: The published unit is None. BytesDownloaded - The number of bytes downloaded by
 * viewers for GET, HEAD, and OPTIONS requests. Statistics: The most useful statistic is Sum. Unit:
 * The published unit is No
 */
export const MetricNameAmazonLightsailDistributionsApi = {
  Requests: "Requests",
  BytesDownloaded: "BytesDownloaded",
  BytesUploaded: "BytesUploaded",
  TotalErrorRate: "TotalErrorRate",
  Http4XxErrorRate: "Http4xxErrorRate",
  Http5XxErrorRate: "Http5xxErrorRate",
  WafAllowedRequests: "WafAllowedRequests",
  WafBlockedRequests: "WafBlockedRequests",
} as const;
export type MetricNameAmazonLightsailDistributionsApi =
  | (typeof MetricNameAmazonLightsailDistributionsApi)[keyof typeof MetricNameAmazonLightsailDistributionsApi]
  | (string & {});

export const metricNameAmazonLightsailDistributionsApiSchema: EnumSchema<MetricNameAmazonLightsailDistributionsApi> =
  s.enumOf<MetricNameAmazonLightsailDistributionsApi>(MetricNameAmazonLightsailDistributionsApi);
