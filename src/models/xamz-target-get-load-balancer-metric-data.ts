import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLoadBalancerMetricData = {
  Lightsail20161128GetLoadBalancerMetricData: "Lightsail_20161128.GetLoadBalancerMetricData",
} as const;
export type XAmzTargetGetLoadBalancerMetricData =
  | (typeof XAmzTargetGetLoadBalancerMetricData)[keyof typeof XAmzTargetGetLoadBalancerMetricData]
  | (string & {});

export const xAmzTargetGetLoadBalancerMetricDataSchema: EnumSchema<XAmzTargetGetLoadBalancerMetricData> =
  s.enumOf<XAmzTargetGetLoadBalancerMetricData>(XAmzTargetGetLoadBalancerMetricData);
