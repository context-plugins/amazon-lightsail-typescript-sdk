import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loadBalancerTlsCertificateDomainValidationOptionSchema,
  type LoadBalancerTlsCertificateDomainValidationOption,
} from "./load-balancer-tls-certificate-domain-validation-option.js";
import {
  renewalStatusLoadBalancerTlsCertificateRenewalSummarySchema,
  type RenewalStatusLoadBalancerTlsCertificateRenewalSummary,
} from "./renewal-status-load-balancer-tls-certificate-renewal-summary.js";

export type LoadBalancerTlsCertificateRenewalSummary = {
  /**
   * The renewal status of the certificate. The following renewal status are possible:
   * PendingAutoRenewal - Lightsail is attempting to automatically validate the domain names of the
   * certificate. No further action is required. PendingValidation - Lightsail couldn't
   * automatically validate one or more domain names of the certificate. You must take action to
   * validate these domain names or the certificate won't be renewed. Check to make sure your
   * certificate's domain validation records exist in your domain's DNS, and that your certificate
   * remains in use. Success - All domain names in the certificate are
   */
  renewalStatus?: RenewalStatusLoadBalancerTlsCertificateRenewalSummary;
  /**
   * Contains information about the validation of each domain name in the certificate, as it
   * pertains to Lightsail's managed renewal. This is different from the initial validation that
   * occurs as a result of the RequestCertificate request.
   */
  domainValidationOptions?: LoadBalancerTlsCertificateDomainValidationOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsCertificateRenewalSummarySchema: Schema<LoadBalancerTlsCertificateRenewalSummary> =
  s.object<LoadBalancerTlsCertificateRenewalSummary>(
    {
      renewalStatus: s.optional(s.lazy(() => renewalStatusLoadBalancerTlsCertificateRenewalSummarySchema)),
      domainValidationOptions: s.optional(
        s.array(s.lazy(() => loadBalancerTlsCertificateDomainValidationOptionSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
