import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type for the instance. The possible values are ipv4 for IPv4 only, ipv6 for IPv6
 * only, and dualstack for IPv4 and IPv6. The default value is dualstack.
 */
export const IpAddressTypeAmazonLightsailInstancesApi = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeAmazonLightsailInstancesApi =
  | (typeof IpAddressTypeAmazonLightsailInstancesApi)[keyof typeof IpAddressTypeAmazonLightsailInstancesApi]
  | (string & {});

export const ipAddressTypeAmazonLightsailInstancesApiSchema: EnumSchema<IpAddressTypeAmazonLightsailInstancesApi> =
  s.enumOf<IpAddressTypeAmazonLightsailInstancesApi>(IpAddressTypeAmazonLightsailInstancesApi);
