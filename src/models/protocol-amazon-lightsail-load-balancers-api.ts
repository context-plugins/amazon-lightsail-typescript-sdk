import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol you have enabled for your load balancer. Valid values are below. You can't just have
 * HTTP_HTTPS, but you can have just HTTP.
 */
export const ProtocolAmazonLightsailLoadBalancersApi = {
  HttpHttps: "HTTP_HTTPS",
  Http: "HTTP",
} as const;
export type ProtocolAmazonLightsailLoadBalancersApi =
  | (typeof ProtocolAmazonLightsailLoadBalancersApi)[keyof typeof ProtocolAmazonLightsailLoadBalancersApi]
  | (string & {});

export const protocolAmazonLightsailLoadBalancersApiSchema: EnumSchema<ProtocolAmazonLightsailLoadBalancersApi> =
  s.enumOf<ProtocolAmazonLightsailLoadBalancersApi>(ProtocolAmazonLightsailLoadBalancersApi);
