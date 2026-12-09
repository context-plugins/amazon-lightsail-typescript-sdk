import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cacheBehaviorPerPathSchema, type CacheBehaviorPerPath } from "./cache-behavior-per-path.js";
import { cacheBehaviorSchema, type CacheBehavior } from "./cache-behavior.js";
import { cacheSettingsSchema, type CacheSettings } from "./cache-settings.js";
import {
  distributionCustomErrorResponseSchema,
  type DistributionCustomErrorResponse,
} from "./distribution-custom-error-response.js";
import { inputOriginSchema, type InputOrigin } from "./input-origin.js";
import {
  ipAddressTypeCreateDistributionRequestSchema,
  type IpAddressTypeCreateDistributionRequest,
} from "./ip-address-type-create-distribution-request.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  viewerMinimumTlsProtocolVersionSchema,
  type ViewerMinimumTlsProtocolVersion,
} from "./viewer-minimum-tls-protocol-version.js";
import { wafRuleSchema, type WafRule } from "./waf-rule.js";

export type CreateDistributionRequest = {
  /** The name for the distribution. */
  distributionName: string;
  origin: InputOrigin;
  defaultCacheBehavior: CacheBehavior;
  cacheBehaviorSettings?: CacheSettings;
  /** An array of objects that describe the per-path cache behavior for the distribution. */
  cacheBehaviors?: CacheBehaviorPerPath[];
  /**
   * The bundle ID to use for the distribution. A distribution bundle describes the specifications
   * of your distribution, such as the monthly cost and monthly network transfer quota. Use the
   * GetDistributionBundles action to get a list of distribution bundle IDs that you can specify.
   */
  bundleId: string;
  /**
   * The IP address type for the distribution. The possible values are ipv4 for IPv4 only, and
   * dualstack for IPv4 and IPv6. The default value is dualstack.
   */
  ipAddressType?: IpAddressTypeCreateDistributionRequest;
  /**
   * The tag keys and optional values to add to the distribution during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /**
   * The name of the SSL/TLS certificate that you want to attach to the distribution. Use the
   * GetCertificates action to get a list of certificate names that you can specify.
   */
  certificateName?: string;
  /** The minimum TLS protocol version for the SSL/TLS certificate. */
  viewerMinimumTlsProtocolVersion?: ViewerMinimumTlsProtocolVersion;
  /**
   * Specifies whether to enable private origin access for the distribution. With private origin
   * access, the distribution can serve objects that aren't publicly accessible from a Lightsail
   * bucket. Lightsail grants the distribution permission to read the bucket's objects. Enabling
   * private origin access doesn't change the bucket's access settings, and you can still retrieve
   * publicly accessible objects directly from the bucket's endpoint. You can enable private origin
   * access only when the distribution's origin is a Lightsail bucket. If the origin is another
   * resource type, the request fails.
   */
  enablePrivateOriginAccess?: boolean;
  /**
   * The object (for example, index.html) that the distribution returns when a viewer requests the
   * root URL of the distribution (/) instead of a specific object. The object that you specify must
   * be available from the origin.
   */
  defaultRootObject?: string;
  /**
   * An array of objects that describe the custom error responses for the distribution. With a
   * custom error response, you can specify the page to return when the origin responds with a given
   * HTTP error code. You can also specify the HTTP status code to send to the viewer.
   */
  customErrorResponses?: DistributionCustomErrorResponse[];
  /**
   * Specifies whether to enable Web Application Firewall (WAF) for the distribution. WAF inspects
   * viewer requests and blocks requests that match the WAF rule groups that you enable. When you
   * enable WAF without specifying the wafRules parameter, the distribution has no WAF rule groups
   * enabled and doesn't block any requests. WAF is available only for distributions that use the
   * medium_1_0 or large_1_0 bundle.
   */
  enableWaf?: boolean;
  /**
   * An array of objects that describe the WAF rule groups to enable for the distribution. The WAF
   * rule groups that you can specify depend on the bundle of the distribution: medium_1_0 –
   * Supports the AWSManagedRulesCommonRuleSet, AWSManagedRulesKnownBadInputsRuleSet, and
   * AWSManagedRulesAnonymousIpList rule groups. large_1_0 – Supports the rule groups for
   * medium_1_0, plus AWSManagedRulesAdminProtectionRuleSet, AWSManagedRulesSQLiRuleSet,
   * AWSManagedRulesLinuxRuleSet, AWSManagedRulesUnixRuleSet, AWSManagedRulesWindowsRuleSet,
   * AWSManagedRulesPHPRuleSet, AWSManagedRulesWordPressRuleSet, AWSManagedRulesA
   */
  wafRules?: WafRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDistributionRequestSchema: Schema<CreateDistributionRequest> =
  s.object<CreateDistributionRequest>(
    {
      distributionName: s.string(),
      origin: inputOriginSchema,
      defaultCacheBehavior: cacheBehaviorSchema,
      cacheBehaviorSettings: s.optional(s.lazy(() => cacheSettingsSchema)),
      cacheBehaviors: s.optional(s.array(s.lazy(() => cacheBehaviorPerPathSchema))),
      bundleId: s.string(),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeCreateDistributionRequestSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      certificateName: s.optional(s.string()),
      viewerMinimumTlsProtocolVersion: s.optional(s.lazy(() => viewerMinimumTlsProtocolVersionSchema)),
      enablePrivateOriginAccess: s.optional(s.boolean()),
      defaultRootObject: s.optional(s.string()),
      customErrorResponses: s.optional(s.array(s.lazy(() => distributionCustomErrorResponseSchema))),
      enableWaf: s.optional(s.boolean()),
      wafRules: s.optional(s.array(s.lazy(() => wafRuleSchema))),
    },
    { additionalProperties: s.json() },
  );
