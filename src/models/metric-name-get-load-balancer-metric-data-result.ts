import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric returned. */
export const MetricNameGetLoadBalancerMetricDataResult = {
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
} as const;
export type MetricNameGetLoadBalancerMetricDataResult =
  | (typeof MetricNameGetLoadBalancerMetricDataResult)[keyof typeof MetricNameGetLoadBalancerMetricDataResult]
  | (string & {});

export const metricNameGetLoadBalancerMetricDataResultSchema: EnumSchema<MetricNameGetLoadBalancerMetricDataResult> =
  s.enumOf<MetricNameGetLoadBalancerMetricDataResult>(MetricNameGetLoadBalancerMetricDataResult);
