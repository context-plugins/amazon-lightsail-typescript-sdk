import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLoadBalancer = {
  Lightsail20161128GetLoadBalancer: "Lightsail_20161128.GetLoadBalancer",
} as const;
export type XAmzTargetGetLoadBalancer =
  | (typeof XAmzTargetGetLoadBalancer)[keyof typeof XAmzTargetGetLoadBalancer]
  | (string & {});

export const xAmzTargetGetLoadBalancerSchema: EnumSchema<XAmzTargetGetLoadBalancer> =
  s.enumOf<XAmzTargetGetLoadBalancer>(XAmzTargetGetLoadBalancer);
