import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLoadBalancer = {
  Lightsail20161128DeleteLoadBalancer: "Lightsail_20161128.DeleteLoadBalancer",
} as const;
export type XAmzTargetDeleteLoadBalancer =
  | (typeof XAmzTargetDeleteLoadBalancer)[keyof typeof XAmzTargetDeleteLoadBalancer]
  | (string & {});

export const xAmzTargetDeleteLoadBalancerSchema: EnumSchema<XAmzTargetDeleteLoadBalancer> =
  s.enumOf<XAmzTargetDeleteLoadBalancer>(XAmzTargetDeleteLoadBalancer);
