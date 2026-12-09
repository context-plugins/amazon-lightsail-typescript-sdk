import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validationStatusLoadBalancerTlsCertificateDomainValidationOptionSchema,
  type ValidationStatusLoadBalancerTlsCertificateDomainValidationOption,
} from "./validation-status-load-balancer-tls-certificate-domain-validation-option.js";

export type LoadBalancerTlsCertificateDomainValidationOption = {
  /** The fully qualified domain name in the certificate request. */
  domainName?: string;
  /** The status of the domain validation. Valid values are listed below. */
  validationStatus?: ValidationStatusLoadBalancerTlsCertificateDomainValidationOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsCertificateDomainValidationOptionSchema: Schema<LoadBalancerTlsCertificateDomainValidationOption> =
  s.object<LoadBalancerTlsCertificateDomainValidationOption>(
    {
      domainName: s.optional(s.string()),
      validationStatus: s.optional(
        s.lazy(() => validationStatusLoadBalancerTlsCertificateDomainValidationOptionSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
