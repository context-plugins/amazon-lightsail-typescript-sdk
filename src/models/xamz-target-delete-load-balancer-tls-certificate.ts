import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLoadBalancerTlsCertificate = {
  Lightsail20161128DeleteLoadBalancerTlsCertificate: "Lightsail_20161128.DeleteLoadBalancerTlsCertificate",
} as const;
export type XAmzTargetDeleteLoadBalancerTlsCertificate =
  | (typeof XAmzTargetDeleteLoadBalancerTlsCertificate)[keyof typeof XAmzTargetDeleteLoadBalancerTlsCertificate]
  | (string & {});

export const xAmzTargetDeleteLoadBalancerTlsCertificateSchema: EnumSchema<XAmzTargetDeleteLoadBalancerTlsCertificate> =
  s.enumOf<XAmzTargetDeleteLoadBalancerTlsCertificate>(XAmzTargetDeleteLoadBalancerTlsCertificate);
