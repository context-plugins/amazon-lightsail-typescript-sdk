import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAttachLoadBalancerTlsCertificate = {
  Lightsail20161128AttachLoadBalancerTlsCertificate: "Lightsail_20161128.AttachLoadBalancerTlsCertificate",
} as const;
export type XAmzTargetAttachLoadBalancerTlsCertificate =
  | (typeof XAmzTargetAttachLoadBalancerTlsCertificate)[keyof typeof XAmzTargetAttachLoadBalancerTlsCertificate]
  | (string & {});

export const xAmzTargetAttachLoadBalancerTlsCertificateSchema: EnumSchema<XAmzTargetAttachLoadBalancerTlsCertificate> =
  s.enumOf<XAmzTargetAttachLoadBalancerTlsCertificate>(XAmzTargetAttachLoadBalancerTlsCertificate);
