import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cacheBehaviorPerPathSchema, type CacheBehaviorPerPath } from "./cache-behavior-per-path.js";
import { cacheBehaviorSchema, type CacheBehavior } from "./cache-behavior.js";
import { cacheSettingsSchema, type CacheSettings } from "./cache-settings.js";
import {
  distributionCustomErrorResponseSchema,
  type DistributionCustomErrorResponse,
} from "./distribution-custom-error-response.js";
import {
  ipAddressTypeLightsailDistributionSchema,
  type IpAddressTypeLightsailDistribution,
} from "./ip-address-type-lightsail-distribution.js";
import { originSchema, type Origin } from "./origin.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeLightsailDistributionSchema,
  type ResourceTypeLightsailDistribution,
} from "./resource-type-lightsail-distribution.js";
import { tagSchema, type Tag } from "./tag.js";
import { wafConfigSchema, type WafConfig } from "./waf-config.js";

export type LightsailDistribution = {
  /** The name of the distribution. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the distribution. */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about your
   * Lightsail distribution. This code enables our support team to look up your Lightsail
   * information more easily.
   */
  supportCode?: string;
  /** The timestamp when the distribution was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type (Distribution). */
  resourceType?: ResourceTypeLightsailDistribution;
  /** The alternate domain names of the distribution. */
  alternativeDomainNames?: string[];
  /** The status of the distribution. */
  status?: string;
  /** Indicates whether the distribution is enabled. */
  isEnabled?: boolean;
  /** The domain name of the distribution. */
  domainName?: string;
  /** The ID of the bundle currently applied to the distribution. */
  bundleId?: string;
  /** The name of the SSL/TLS certificate attached to the distribution, if any. */
  certificateName?: string;
  origin?: Origin;
  /** The public DNS of the origin. */
  originPublicDns?: string;
  defaultCacheBehavior?: CacheBehavior;
  cacheBehaviorSettings?: CacheSettings;
  /** An array of objects that describe the per-path cache behavior of the distribution. */
  cacheBehaviors?: CacheBehaviorPerPath[];
  /**
   * Indicates whether the bundle that is currently applied to your distribution, specified using
   * the distributionName parameter, can be changed to another bundle. Use the
   * UpdateDistributionBundle action to change your distribution's bundle.
   */
  ableToUpdateBundle?: boolean;
  /**
   * The IP address type of the distribution. The possible values are ipv4 for IPv4 only, and
   * dualstack for IPv4 and IPv6.
   */
  ipAddressType?: IpAddressTypeLightsailDistribution;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The minimum TLS protocol version that the distribution can use to communicate with viewers. */
  viewerMinimumTlsProtocolVersion?: string;
  /**
   * The object (for example, index.html) that the distribution returns when a viewer requests the
   * root URL of the distribution (/) instead of a specific object.
   */
  defaultRootObject?: string;
  /**
   * An array of objects that describe the custom error responses configured for the distribution.
   */
  customErrorResponses?: DistributionCustomErrorResponse[];
  waf?: WafConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lightsailDistributionSchema: Schema<LightsailDistribution> = s.object<LightsailDistribution>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeLightsailDistributionSchema)),
    alternativeDomainNames: s.optional(s.array(s.string())),
    status: s.optional(s.string()),
    isEnabled: s.optional(s.boolean()),
    domainName: s.optional(s.string()),
    bundleId: s.optional(s.string()),
    certificateName: s.optional(s.string()),
    origin: s.optional(s.lazy(() => originSchema)),
    originPublicDns: s.optional(s.string()),
    defaultCacheBehavior: s.optional(s.lazy(() => cacheBehaviorSchema)),
    cacheBehaviorSettings: s.optional(s.lazy(() => cacheSettingsSchema)),
    cacheBehaviors: s.optional(s.array(s.lazy(() => cacheBehaviorPerPathSchema))),
    ableToUpdateBundle: s.optional(s.boolean()),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeLightsailDistributionSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    viewerMinimumTlsProtocolVersion: s.optional(s.string()),
    defaultRootObject: s.optional(s.string()),
    customErrorResponses: s.optional(s.array(s.lazy(() => distributionCustomErrorResponseSchema))),
    waf: s.optional(s.lazy(() => wafConfigSchema)),
    _keysMap: {
      originPublicDns: "originPublicDNS",
    },
  },
  { additionalProperties: s.json() },
);
