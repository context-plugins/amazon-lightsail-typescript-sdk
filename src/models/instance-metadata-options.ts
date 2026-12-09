import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpEndpointSchema, type HttpEndpoint } from "./http-endpoint.js";
import { httpProtocolIpv6Schema, type HttpProtocolIpv6 } from "./http-protocol-ipv6.js";
import { httpTokensSchema, type HttpTokens } from "./http-tokens.js";
import {
  stateInstanceMetadataOptionsSchema,
  type StateInstanceMetadataOptions,
} from "./state-instance-metadata-options.js";

export type InstanceMetadataOptions = {
  /**
   * The state of the metadata option changes. The following states are possible: pending - The
   * metadata options are being updated. The instance is not yet ready to process metadata traffic
   * with the new selection. applied - The metadata options have been successfully applied to the
   * instance.
   */
  state?: StateInstanceMetadataOptions;
  /**
   * The state of token usage for your instance metadata requests. If the state is optional, you can
   * choose whether to retrieve instance metadata with a signed token header on your request. If you
   * retrieve the IAM role credentials without a token, the version 1.0 role credentials are
   * returned. If you retrieve the IAM role credentials by using a valid signed token, the version
   * 2.0 role credentials are returned. If the state is required, you must send a signed token
   * header with all instance metadata retrieval requests. In this state, retrieving the IAM role
   * credential always returns the version 2.0 c
   */
  httpTokens?: HttpTokens;
  /**
   * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled. If the
   * value is disabled, you cannot access your instance metadata.
   */
  httpEndpoint?: HttpEndpoint;
  /**
   * The desired HTTP PUT response hop limit for instance metadata requests. A larger number means
   * that the instance metadata requests can travel farther.
   */
  httpPutResponseHopLimit?: number;
  /**
   * Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.
   */
  httpProtocolIpv6?: HttpProtocolIpv6;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataOptionsSchema: Schema<InstanceMetadataOptions> =
  s.object<InstanceMetadataOptions>(
    {
      state: s.optional(s.lazy(() => stateInstanceMetadataOptionsSchema)),
      httpTokens: s.optional(s.lazy(() => httpTokensSchema)),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpProtocolIpv6: s.optional(s.lazy(() => httpProtocolIpv6Schema)),
    },
    { additionalProperties: s.json() },
  );
