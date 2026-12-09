import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type that the distribution uses when connecting to the origin. The possible values
 * are ipv4 for IPv4 only, ipv6 for IPv6 only, and dualstack for IPv4 and IPv6.
 */
export const IpAddressTypeAmazonLightsailDistributionsApi = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  Dualstack: "dualstack",
} as const;
export type IpAddressTypeAmazonLightsailDistributionsApi =
  | (typeof IpAddressTypeAmazonLightsailDistributionsApi)[keyof typeof IpAddressTypeAmazonLightsailDistributionsApi]
  | (string & {});

export const ipAddressTypeAmazonLightsailDistributionsApiSchema: EnumSchema<IpAddressTypeAmazonLightsailDistributionsApi> =
  s.enumOf<IpAddressTypeAmazonLightsailDistributionsApi>(IpAddressTypeAmazonLightsailDistributionsApi);
