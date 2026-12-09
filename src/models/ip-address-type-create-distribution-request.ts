import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type for the distribution. The possible values are ipv4 for IPv4 only, and
 * dualstack for IPv4 and IPv6. The default value is dualstack.
 */
export const IpAddressTypeCreateDistributionRequest = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeCreateDistributionRequest =
  | (typeof IpAddressTypeCreateDistributionRequest)[keyof typeof IpAddressTypeCreateDistributionRequest]
  | (string & {});

export const ipAddressTypeCreateDistributionRequestSchema: EnumSchema<IpAddressTypeCreateDistributionRequest> =
  s.enumOf<IpAddressTypeCreateDistributionRequest>(IpAddressTypeCreateDistributionRequest);
