import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAttachInstancesToLoadBalancer = {
  Lightsail20161128AttachInstancesToLoadBalancer: "Lightsail_20161128.AttachInstancesToLoadBalancer",
} as const;
export type XAmzTargetAttachInstancesToLoadBalancer =
  | (typeof XAmzTargetAttachInstancesToLoadBalancer)[keyof typeof XAmzTargetAttachInstancesToLoadBalancer]
  | (string & {});

export const xAmzTargetAttachInstancesToLoadBalancerSchema: EnumSchema<XAmzTargetAttachInstancesToLoadBalancer> =
  s.enumOf<XAmzTargetAttachInstancesToLoadBalancer>(XAmzTargetAttachInstancesToLoadBalancer);
