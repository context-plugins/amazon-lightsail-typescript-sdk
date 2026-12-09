import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpEndpointUpdateInstanceMetadataOptionsRequestSchema,
  type HttpEndpointUpdateInstanceMetadataOptionsRequest,
} from "./http-endpoint-update-instance-metadata-options-request.js";
import {
  httpProtocolIpv6UpdateInstanceMetadataOptionsRequestSchema,
  type HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest,
} from "./http-protocol-ipv6-update-instance-metadata-options-request.js";
import {
  httpTokensUpdateInstanceMetadataOptionsRequestSchema,
  type HttpTokensUpdateInstanceMetadataOptionsRequest,
} from "./http-tokens-update-instance-metadata-options-request.js";

export type UpdateInstanceMetadataOptionsRequest = {
  /** The name of the instance for which to update metadata parameters. */
  instanceName: string;
  /**
   * The state of token usage for your instance metadata requests. If the parameter is not specified
   * in the request, the default state is optional. If the state is optional, you can choose whether
   * to retrieve instance metadata with a signed token header on your request. If you retrieve the
   * IAM role credentials without a token, the version 1.0 role credentials are returned. If you
   * retrieve the IAM role credentials by using a valid signed token, the version 2.0 role
   * credentials are returned. If the state is required, you must send a signed token header with
   * all instance metadata retrieval requests. I
   */
  httpTokens?: HttpTokensUpdateInstanceMetadataOptionsRequest;
  /**
   * Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not
   * specified, the existing state is maintained. If you specify a value of disabled, you cannot
   * access your instance metadata.
   */
  httpEndpoint?: HttpEndpointUpdateInstanceMetadataOptionsRequest;
  /**
   * The desired HTTP PUT response hop limit for instance metadata requests. A larger number means
   * that the instance metadata requests can travel farther. If no parameter is specified, the
   * existing state is maintained.
   */
  httpPutResponseHopLimit?: number;
  /**
   * Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies
   * only when the HTTP metadata endpoint is enabled. This parameter is available only for instances
   * in the Europe (Stockholm) Amazon Web Services Region (eu-north-1).
   */
  httpProtocolIpv6?: HttpProtocolIpv6UpdateInstanceMetadataOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstanceMetadataOptionsRequestSchema: Schema<UpdateInstanceMetadataOptionsRequest> =
  s.object<UpdateInstanceMetadataOptionsRequest>(
    {
      instanceName: s.string(),
      httpTokens: s.optional(s.lazy(() => httpTokensUpdateInstanceMetadataOptionsRequestSchema)),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointUpdateInstanceMetadataOptionsRequestSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6UpdateInstanceMetadataOptionsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
