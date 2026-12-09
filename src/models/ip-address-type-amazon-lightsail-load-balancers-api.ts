import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type for the load balancer. The possible values are ipv4 for IPv4 only, ipv6 for
 * IPv6 only, and dualstack for IPv4 and IPv6. The default value is dualstack.
 */
export const IpAddressTypeAmazonLightsailLoadBalancersApi = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeAmazonLightsailLoadBalancersApi =
  | (typeof IpAddressTypeAmazonLightsailLoadBalancersApi)[keyof typeof IpAddressTypeAmazonLightsailLoadBalancersApi]
  | (string & {});

export const ipAddressTypeAmazonLightsailLoadBalancersApiSchema: EnumSchema<IpAddressTypeAmazonLightsailLoadBalancersApi> =
  s.enumOf<IpAddressTypeAmazonLightsailLoadBalancersApi>(IpAddressTypeAmazonLightsailLoadBalancersApi);
