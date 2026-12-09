import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the domain validation. Valid values are listed below. */
export const ValidationStatusLoadBalancerTlsCertificateDomainValidationOption = {
  PendingValidation: "PENDING_VALIDATION",
  Failed: "FAILED",
  Success: "SUCCESS",
} as const;
export type ValidationStatusLoadBalancerTlsCertificateDomainValidationOption =
  | (typeof ValidationStatusLoadBalancerTlsCertificateDomainValidationOption)[keyof typeof ValidationStatusLoadBalancerTlsCertificateDomainValidationOption]
  | (string & {});

export const validationStatusLoadBalancerTlsCertificateDomainValidationOptionSchema: EnumSchema<ValidationStatusLoadBalancerTlsCertificateDomainValidationOption> =
  s.enumOf<ValidationStatusLoadBalancerTlsCertificateDomainValidationOption>(
    ValidationStatusLoadBalancerTlsCertificateDomainValidationOption,
  );
