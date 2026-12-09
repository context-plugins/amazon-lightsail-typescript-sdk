import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLoadBalancerAttribute = {
  Lightsail20161128UpdateLoadBalancerAttribute: "Lightsail_20161128.UpdateLoadBalancerAttribute",
} as const;
export type XAmzTargetUpdateLoadBalancerAttribute =
  | (typeof XAmzTargetUpdateLoadBalancerAttribute)[keyof typeof XAmzTargetUpdateLoadBalancerAttribute]
  | (string & {});

export const xAmzTargetUpdateLoadBalancerAttributeSchema: EnumSchema<XAmzTargetUpdateLoadBalancerAttribute> =
  s.enumOf<XAmzTargetUpdateLoadBalancerAttribute>(XAmzTargetUpdateLoadBalancerAttribute);
