import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachInstancesFromLoadBalancer = {
  Lightsail20161128DetachInstancesFromLoadBalancer: "Lightsail_20161128.DetachInstancesFromLoadBalancer",
} as const;
export type XAmzTargetDetachInstancesFromLoadBalancer =
  | (typeof XAmzTargetDetachInstancesFromLoadBalancer)[keyof typeof XAmzTargetDetachInstancesFromLoadBalancer]
  | (string & {});

export const xAmzTargetDetachInstancesFromLoadBalancerSchema: EnumSchema<XAmzTargetDetachInstancesFromLoadBalancer> =
  s.enumOf<XAmzTargetDetachInstancesFromLoadBalancer>(XAmzTargetDetachInstancesFromLoadBalancer);
