import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the instance. The possible values are ipv4 for IPv4 only, ipv6 for IPv6
 * only, and dualstack for IPv4 and IPv6.
 */
export const IpAddressTypeInstance = {
  Dualstack: "dualstack",
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeInstance =
  | (typeof IpAddressTypeInstance)[keyof typeof IpAddressTypeInstance]
  | (string & {});

export const ipAddressTypeInstanceSchema: EnumSchema<IpAddressTypeInstance> =
  s.enumOf<IpAddressTypeInstance>(IpAddressTypeInstance);
