import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The validation status. Valid values are listed below. */
export const ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord = {
  PendingValidation: "PENDING_VALIDATION",
  Failed: "FAILED",
  Success: "SUCCESS",
} as const;
export type ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord =
  | (typeof ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord)[keyof typeof ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord]
  | (string & {});

export const validationStatusLoadBalancerTlsCertificateDomainValidationRecordSchema: EnumSchema<ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord> =
  s.enumOf<ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord>(
    ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord,
  );
