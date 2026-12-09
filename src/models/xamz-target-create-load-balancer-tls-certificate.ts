import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateLoadBalancerTlsCertificate = {
  Lightsail20161128CreateLoadBalancerTlsCertificate: "Lightsail_20161128.CreateLoadBalancerTlsCertificate",
} as const;
export type XAmzTargetCreateLoadBalancerTlsCertificate =
  | (typeof XAmzTargetCreateLoadBalancerTlsCertificate)[keyof typeof XAmzTargetCreateLoadBalancerTlsCertificate]
  | (string & {});

export const xAmzTargetCreateLoadBalancerTlsCertificateSchema: EnumSchema<XAmzTargetCreateLoadBalancerTlsCertificate> =
  s.enumOf<XAmzTargetCreateLoadBalancerTlsCertificate>(XAmzTargetCreateLoadBalancerTlsCertificate);
