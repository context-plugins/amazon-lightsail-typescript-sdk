import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailLoadBalancersApi = {
  Lightsail20161128CreateLoadBalancer: "Lightsail_20161128.CreateLoadBalancer",
} as const;
export type XAmzTargetAmazonLightsailLoadBalancersApi =
  | (typeof XAmzTargetAmazonLightsailLoadBalancersApi)[keyof typeof XAmzTargetAmazonLightsailLoadBalancersApi]
  | (string & {});

export const xAmzTargetAmazonLightsailLoadBalancersApiSchema: EnumSchema<XAmzTargetAmazonLightsailLoadBalancersApi> =
  s.enumOf<XAmzTargetAmazonLightsailLoadBalancersApi>(XAmzTargetAmazonLightsailLoadBalancersApi);
