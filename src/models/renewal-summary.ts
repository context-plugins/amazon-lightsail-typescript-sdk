import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainValidationRecordSchema, type DomainValidationRecord } from "./domain-validation-record.js";
import { renewalStatusSchema, type RenewalStatus } from "./renewal-status.js";

export type RenewalSummary = {
  /** An array of objects that describe the domain validation records of the certificate. */
  domainValidationRecords?: DomainValidationRecord[];
  /**
   * The renewal status of the certificate. The following renewal status are possible:
   * PendingAutoRenewal - Lightsail is attempting to automatically validate the domain names of the
   * certificate. No further action is required. PendingValidation - Lightsail couldn't
   * automatically validate one or more domain names of the certificate. You must take action to
   * validate these domain names or the certificate won't be renewed. Check to make sure your
   * certificate's domain validation records exist in your domain's DNS, and that your certificate
   * remains in use. Success - All domain names in the certificate are
   */
  renewalStatus?: RenewalStatus;
  /** The reason for the renewal status of the certificate. */
  renewalStatusReason?: string;
  /** The timestamp when the certificate was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renewalSummarySchema: Schema<RenewalSummary> = s.object<RenewalSummary>(
  {
    domainValidationRecords: s.optional(s.array(s.lazy(() => domainValidationRecordSchema))),
    renewalStatus: s.optional(s.lazy(() => renewalStatusSchema)),
    renewalStatusReason: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
