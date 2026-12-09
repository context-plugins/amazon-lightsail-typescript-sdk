import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonLightsailInstancesApiSchema,
  type ProtocolAmazonLightsailInstancesApi,
} from "./protocol-amazon-lightsail-instances-api.js";

export type PortInfo = {
  /**
   * The first port in a range of open ports on an instance. Allowed ports: TCP and UDP - 0 to 65535
   * ICMP - The ICMP type for IPv4 addresses. For example, specify 8 as the fromPort (ICMP type),
   * and -1 as the toPort (ICMP code), to enable ICMP Ping. For more information, see Control
   * Messages on Wikipedia. ICMPv6 - The ICMP type for IPv6 addresses. For example, specify 128 as
   * the fromPort (ICMPv6 type), and 0 as toPort (ICMPv6 code). For more information, see Internet
   * Control Message Protocol for IPv6.
   */
  fromPort?: number;
  /**
   * The last port in a range of open ports on an instance. Allowed ports: TCP and UDP - 0 to 65535
   * ICMP - The ICMP code for IPv4 addresses. For example, specify 8 as the fromPort (ICMP type),
   * and -1 as the toPort (ICMP code), to enable ICMP Ping. For more information, see Control
   * Messages on Wikipedia. ICMPv6 - The ICMP code for IPv6 addresses. For example, specify 128 as
   * the fromPort (ICMPv6 type), and 0 as toPort (ICMPv6 code). For more information, see Internet
   * Control Message Protocol for IPv6.
   */
  toPort?: number;
  /**
   * The IP protocol name. The name can be one of the following: tcp - Transmission Control Protocol
   * (TCP) provides reliable, ordered, and error-checked delivery of streamed data between
   * applications running on hosts communicating by an IP network. If you have an application that
   * doesn't require reliable data stream service, use UDP instead. all - All transport layer
   * protocol types. For more general information, see Transport layer on Wikipedia. udp - With User
   * Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts
   * on an Internet Protocol (IP) network. Prior
   */
  protocol?: ProtocolAmazonLightsailInstancesApi;
  /**
   * The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to
   * an instance through the ports, and the protocol. The ipv6Cidrs parameter lists the IPv6
   * addresses that are allowed to connect to an instance. Examples: To allow the IP address
   * 192.0.2.44, specify 192.0.2.44 or 192.0.2.44/32. To allow the IP addresses 192.0.2.0 to
   * 192.0.2.255, specify 192.0.2.0/24. For more information about CIDR block notation, see
   * Classless Inter-Domain Routing on Wikipedia.
   */
  cidrs?: string[];
  /**
   * The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to
   * an instance through the ports, and the protocol. Only devices with an IPv6 address can connect
   * to an instance through IPv6; otherwise, IPv4 should be used. The cidrs parameter lists the IPv4
   * addresses that are allowed to connect to an instance. For more information about CIDR block
   * notation, see Classless Inter-Domain Routing on Wikipedia.
   */
  ipv6Cidrs?: string[];
  /**
   * An alias that defines access for a preconfigured range of IP addresses. The only alias
   * currently supported is lightsail-connect, which allows IP addresses of the browser-based
   * RDP/SSH client in the Lightsail console to connect to your instance.
   */
  cidrListAliases?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portInfoSchema: Schema<PortInfo> = s.object<PortInfo>(
  {
    fromPort: s.optional(s.int()),
    toPort: s.optional(s.int()),
    protocol: s.optional(s.lazy(() => protocolAmazonLightsailInstancesApiSchema)),
    cidrs: s.optional(s.array(s.string())),
    ipv6Cidrs: s.optional(s.array(s.string())),
    cidrListAliases: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
