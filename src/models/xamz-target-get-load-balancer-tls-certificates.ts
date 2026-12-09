import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLoadBalancerTlsCertificates = {
  Lightsail20161128GetLoadBalancerTlsCertificates: "Lightsail_20161128.GetLoadBalancerTlsCertificates",
} as const;
export type XAmzTargetGetLoadBalancerTlsCertificates =
  | (typeof XAmzTargetGetLoadBalancerTlsCertificates)[keyof typeof XAmzTargetGetLoadBalancerTlsCertificates]
  | (string & {});

export const xAmzTargetGetLoadBalancerTlsCertificatesSchema: EnumSchema<XAmzTargetGetLoadBalancerTlsCertificates> =
  s.enumOf<XAmzTargetGetLoadBalancerTlsCertificates>(XAmzTargetGetLoadBalancerTlsCertificates);
