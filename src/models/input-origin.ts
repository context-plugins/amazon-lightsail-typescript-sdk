import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeAmazonLightsailDistributionsApiSchema,
  type IpAddressTypeAmazonLightsailDistributionsApi,
} from "./ip-address-type-amazon-lightsail-distributions-api.js";
import { protocolPolicySchema, type ProtocolPolicy } from "./protocol-policy.js";
import { regionNameVariantXtjcaxSchema, type RegionNameVariantXtjcax } from "./region-name-variant-xtjcax.js";

export type InputOrigin = {
  /** The name of the origin resource. */
  name?: string;
  /** The AWS Region name of the origin resource. */
  regionName?: RegionNameVariantXtjcax;
  /**
   * The protocol that your Amazon Lightsail distribution uses when establishing a connection with
   * your origin to pull content.
   */
  protocolPolicy?: ProtocolPolicy;
  /**
   * The amount of time, in seconds, that the distribution waits for a response after forwarding a
   * request to the origin. The minimum timeout is 1 second, the maximum is 60 seconds, and the
   * default (if you don't specify otherwise) is 30 seconds.
   */
  responseTimeout?: number;
  /**
   * The IP address type that the distribution uses when connecting to the origin. The possible
   * values are ipv4 for IPv4 only, ipv6 for IPv6 only, and dualstack for IPv4 and IPv6.
   */
  ipAddressType?: IpAddressTypeAmazonLightsailDistributionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputOriginSchema: Schema<InputOrigin> = s.object<InputOrigin>(
  {
    name: s.optional(s.string()),
    regionName: s.optional(s.lazy(() => regionNameVariantXtjcaxSchema)),
    protocolPolicy: s.optional(s.lazy(() => protocolPolicySchema)),
    responseTimeout: s.optional(s.int()),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonLightsailDistributionsApiSchema)),
  },
  { additionalProperties: s.json() },
);
