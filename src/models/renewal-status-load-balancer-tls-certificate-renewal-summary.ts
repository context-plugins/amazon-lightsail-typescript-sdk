import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The renewal status of the certificate. The following renewal status are possible:
 * PendingAutoRenewal - Lightsail is attempting to automatically validate the domain names of the
 * certificate. No further action is required. PendingValidation - Lightsail couldn't automatically
 * validate one or more domain names of the certificate. You must take action to validate these
 * domain names or the certificate won't be renewed. Check to make sure your certificate's domain
 * validation records exist in your domain's DNS, and that your certificate remains in use. Success
 * - All domain names in the certificate are
 */
export const RenewalStatusLoadBalancerTlsCertificateRenewalSummary = {
  PendingAutoRenewal: "PENDING_AUTO_RENEWAL",
  PendingValidation: "PENDING_VALIDATION",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type RenewalStatusLoadBalancerTlsCertificateRenewalSummary =
  | (typeof RenewalStatusLoadBalancerTlsCertificateRenewalSummary)[keyof typeof RenewalStatusLoadBalancerTlsCertificateRenewalSummary]
  | (string & {});

export const renewalStatusLoadBalancerTlsCertificateRenewalSummarySchema: EnumSchema<RenewalStatusLoadBalancerTlsCertificateRenewalSummary> =
  s.enumOf<RenewalStatusLoadBalancerTlsCertificateRenewalSummary>(
    RenewalStatusLoadBalancerTlsCertificateRenewalSummary,
  );
