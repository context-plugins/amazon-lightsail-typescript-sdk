import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type to set for the specified resource. The possible values are ipv4 for IPv4
 * only, ipv6 for IPv6 only, and dualstack for IPv4 and IPv6.
 */
export const IpAddressType = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);
