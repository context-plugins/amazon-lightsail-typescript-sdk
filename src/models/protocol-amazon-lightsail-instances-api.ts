import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP protocol name. The name can be one of the following: tcp - Transmission Control Protocol
 * (TCP) provides reliable, ordered, and error-checked delivery of streamed data between
 * applications running on hosts communicating by an IP network. If you have an application that
 * doesn't require reliable data stream service, use UDP instead. all - All transport layer protocol
 * types. For more general information, see Transport layer on Wikipedia. udp - With User Datagram
 * Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an
 * Internet Protocol (IP) network. Prior
 */
export const ProtocolAmazonLightsailInstancesApi = {
  Tcp: "tcp",
  All: "all",
  Udp: "udp",
  Icmp: "icmp",
  Icmpv6: "icmpv6",
} as const;
export type ProtocolAmazonLightsailInstancesApi =
  | (typeof ProtocolAmazonLightsailInstancesApi)[keyof typeof ProtocolAmazonLightsailInstancesApi]
  | (string & {});

export const protocolAmazonLightsailInstancesApiSchema: EnumSchema<ProtocolAmazonLightsailInstancesApi> =
  s.enumOf<ProtocolAmazonLightsailInstancesApi>(ProtocolAmazonLightsailInstancesApi);
