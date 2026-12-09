import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the load balancer. The possible values are ipv4 for IPv4 only, ipv6 for
 * IPv6 only, and dualstack for IPv4 and IPv6.
 */
export const IpAddressTypeLoadBalancer = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeLoadBalancer =
  | (typeof IpAddressTypeLoadBalancer)[keyof typeof IpAddressTypeLoadBalancer]
  | (string & {});

export const ipAddressTypeLoadBalancerSchema: EnumSchema<IpAddressTypeLoadBalancer> =
  s.enumOf<IpAddressTypeLoadBalancer>(IpAddressTypeLoadBalancer);
