import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The validation status of the SSL/TLS certificate. Valid values are below. */
export const StatusLoadBalancerTlsCertificate = {
  PendingValidation: "PENDING_VALIDATION",
  Issued: "ISSUED",
  Inactive: "INACTIVE",
  Expired: "EXPIRED",
  ValidationTimedOut: "VALIDATION_TIMED_OUT",
  Revoked: "REVOKED",
  Failed: "FAILED",
  Unknown: "UNKNOWN",
} as const;
export type StatusLoadBalancerTlsCertificate =
  | (typeof StatusLoadBalancerTlsCertificate)[keyof typeof StatusLoadBalancerTlsCertificate]
  | (string & {});

export const statusLoadBalancerTlsCertificateSchema: EnumSchema<StatusLoadBalancerTlsCertificate> =
  s.enumOf<StatusLoadBalancerTlsCertificate>(StatusLoadBalancerTlsCertificate);
