import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The validation failure reason, if any, of the certificate. The following failure reasons are
 * possible: NO_AVAILABLE_CONTACTS - This failure applies to email validation, which is not
 * available for Lightsail certificates. ADDITIONAL_VERIFICATION_REQUIRED - Lightsail requires
 * additional information to process this certificate request. This can happen as a fraud-protection
 * measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the
 * required information, use the AWS Support Center to contact AWS Support. You cannot request a
 * certificate for Amazon-owned domain names su
 */
export const FailureReason = {
  NoAvailableContacts: "NO_AVAILABLE_CONTACTS",
  AdditionalVerificationRequired: "ADDITIONAL_VERIFICATION_REQUIRED",
  DomainNotAllowed: "DOMAIN_NOT_ALLOWED",
  InvalidPublicDomain: "INVALID_PUBLIC_DOMAIN",
  Other: "OTHER",
} as const;
export type FailureReason = (typeof FailureReason)[keyof typeof FailureReason] | (string & {});

export const failureReasonSchema: EnumSchema<FailureReason> = s.enumOf<FailureReason>(FailureReason);
