import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLoadBalancerTlsPolicies = {
  Lightsail20161128GetLoadBalancerTlsPolicies: "Lightsail_20161128.GetLoadBalancerTlsPolicies",
} as const;
export type XAmzTargetGetLoadBalancerTlsPolicies =
  | (typeof XAmzTargetGetLoadBalancerTlsPolicies)[keyof typeof XAmzTargetGetLoadBalancerTlsPolicies]
  | (string & {});

export const xAmzTargetGetLoadBalancerTlsPoliciesSchema: EnumSchema<XAmzTargetGetLoadBalancerTlsPolicies> =
  s.enumOf<XAmzTargetGetLoadBalancerTlsPolicies>(XAmzTargetGetLoadBalancerTlsPolicies);
