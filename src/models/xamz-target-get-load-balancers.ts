import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLoadBalancers = {
  Lightsail20161128GetLoadBalancers: "Lightsail_20161128.GetLoadBalancers",
} as const;
export type XAmzTargetGetLoadBalancers =
  | (typeof XAmzTargetGetLoadBalancers)[keyof typeof XAmzTargetGetLoadBalancers]
  | (string & {});

export const xAmzTargetGetLoadBalancersSchema: EnumSchema<XAmzTargetGetLoadBalancers> =
  s.enumOf<XAmzTargetGetLoadBalancers>(XAmzTargetGetLoadBalancers);
