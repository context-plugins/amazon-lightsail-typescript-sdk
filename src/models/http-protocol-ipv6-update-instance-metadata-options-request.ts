import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies
 * only when the HTTP metadata endpoint is enabled. This parameter is available only for instances
 * in the Europe (Stockholm) Amazon Web Services Region (eu-north-1).
 */
export const HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest =
  | (typeof HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest)[keyof typeof HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest]
  | (string & {});

export const httpProtocolIpv6UpdateInstanceMetadataOptionsRequestSchema: EnumSchema<HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest> =
  s.enumOf<HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest>(
    HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest,
  );
