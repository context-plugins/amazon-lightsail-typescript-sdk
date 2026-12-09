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
  viewerMinimumTlsProtocolVersionUpdateDistributionRequestSchema,
  type ViewerMinimumTlsProtocolVersionUpdateDistributionRequest,
} from "./viewer-minimum-tls-protocol-version-update-distribution-request.js";
import { wafRuleSchema, type WafRule } from "./waf-rule.js";

export type UpdateDistributionRequest = {
  /**
   * The name of the distribution to update. Use the GetDistributions action to get a list of
   * distribution names that you can specify.
   */
  distributionName: string;
  origin?: InputOrigin;
  defaultCacheBehavior?: CacheBehavior;
  cacheBehaviorSettings?: CacheSettings;
  /** An array of objects that describe the per-path cache behavior for the distribution. */
  cacheBehaviors?: CacheBehaviorPerPath[];
  /** Indicates whether to enable the distribution. */
  isEnabled?: boolean;
  /**
   * Use this parameter to update the minimum TLS protocol version for the SSL/TLS certificate
   * that's attached to the distribution.
   */
  viewerMinimumTlsProtocolVersion?: ViewerMinimumTlsProtocolVersionUpdateDistributionRequest;
  /**
   * The name of the SSL/TLS certificate that you want to attach to the distribution. Only
   * certificates with a status of ISSUED can be attached to a distribution. Use the GetCertificates
   * action to get a list of certificate names that you can specify.
   */
  certificateName?: string;
  /**
   * Indicates whether the default SSL/TLS certificate is attached to the distribution. The default
   * value is true. When true, the distribution uses the default domain name such as
   * d111111abcdef8.cloudfront.net. Set this value to false to attach a new certificate to the
   * distribution.
   */
  useDefaultCertificate?: boolean;
  /**
   * Specifies whether to enable private origin access for the distribution. With private origin
   * access, the distribution can serve objects that aren't publicly accessible from a Lightsail
   * bucket. Lightsail grants the distribution permission to read the bucket's objects. Enabling
   * private origin access doesn't change the bucket's access settings, and you can still retrieve
   * publicly accessible objects directly from the bucket's endpoint. When you include this
   * parameter, you must also include the origin parameter with the resource name, even if the
   * origin is not changing. You can enable private origin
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
   * medium_1_0 or large_1_0 bundle. Setting this parameter to false disables WAF for the
   * distribution and removes its WAF rule groups. You must enable the WAF rule groups again if you
   * enable WAF again.
   */
  enableWaf?: boolean;
  /**
   * An array of objects that describe the WAF rule groups to enable for the distribution. The array
   * that you specify replaces the existing WAF rule groups of the distribution. To keep a WAF rule
   * group enabled, include it in the array. To disable all WAF rule groups, specify an empty array.
   * You can specify this parameter only when WAF is enabled for the distribution. The WAF rule
   * groups that you can specify depend on the bundle of the distribution: medium_1_0 – Supports the
   * AWSManagedRulesCommonRuleSet, AWSManagedRulesKnownBadInputsRuleSet, and
   * AWSManagedRulesAnonymousIpList rule groups. large_1_0
   */
  wafRules?: WafRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDistributionRequestSchema: Schema<UpdateDistributionRequest> =
  s.object<UpdateDistributionRequest>(
    {
      distributionName: s.string(),
      origin: s.optional(s.lazy(() => inputOriginSchema)),
      defaultCacheBehavior: s.optional(s.lazy(() => cacheBehaviorSchema)),
      cacheBehaviorSettings: s.optional(s.lazy(() => cacheSettingsSchema)),
      cacheBehaviors: s.optional(s.array(s.lazy(() => cacheBehaviorPerPathSchema))),
      isEnabled: s.optional(s.boolean()),
      viewerMinimumTlsProtocolVersion: s.optional(
        s.lazy(() => viewerMinimumTlsProtocolVersionUpdateDistributionRequestSchema),
      ),
      certificateName: s.optional(s.string()),
      useDefaultCertificate: s.optional(s.boolean()),
      enablePrivateOriginAccess: s.optional(s.boolean()),
      defaultRootObject: s.optional(s.string()),
      customErrorResponses: s.optional(s.array(s.lazy(() => distributionCustomErrorResponseSchema))),
      enableWaf: s.optional(s.boolean()),
      wafRules: s.optional(s.array(s.lazy(() => wafRuleSchema))),
    },
    { additionalProperties: s.json() },
  );
