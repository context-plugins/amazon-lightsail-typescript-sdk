import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The validation status of the certificate. */
export const StatusCertificate = {
  PendingValidation: "PENDING_VALIDATION",
  Issued: "ISSUED",
  Inactive: "INACTIVE",
  Expired: "EXPIRED",
  ValidationTimedOut: "VALIDATION_TIMED_OUT",
  Revoked: "REVOKED",
  Failed: "FAILED",
} as const;
export type StatusCertificate = (typeof StatusCertificate)[keyof typeof StatusCertificate] | (string & {});

export const statusCertificateSchema: EnumSchema<StatusCertificate> =
  s.enumOf<StatusCertificate>(StatusCertificate);
