import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the distribution. The possible values are ipv4 for IPv4 only, and
 * dualstack for IPv4 and IPv6.
 */
export const IpAddressTypeLightsailDistribution = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeLightsailDistribution =
  | (typeof IpAddressTypeLightsailDistribution)[keyof typeof IpAddressTypeLightsailDistribution]
  | (string & {});

export const ipAddressTypeLightsailDistributionSchema: EnumSchema<IpAddressTypeLightsailDistribution> =
  s.enumOf<IpAddressTypeLightsailDistribution>(IpAddressTypeLightsailDistribution);
