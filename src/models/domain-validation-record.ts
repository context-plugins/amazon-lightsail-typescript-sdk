import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dnsRecordCreationStateSchema, type DnsRecordCreationState } from "./dns-record-creation-state.js";
import { resourceRecordSchema, type ResourceRecord } from "./resource-record.js";
import { validationStatusSchema, type ValidationStatus } from "./validation-status.js";

export type DomainValidationRecord = {
  /**
   * The domain name of the certificate validation record. For example, example.com or
   * www.example.com.
   */
  domainName?: string;
  resourceRecord?: ResourceRecord;
  dnsRecordCreationState?: DnsRecordCreationState;
  /** The validation status of the record. */
  validationStatus?: ValidationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainValidationRecordSchema: Schema<DomainValidationRecord> = s.object<DomainValidationRecord>(
  {
    domainName: s.optional(s.string()),
    resourceRecord: s.optional(s.lazy(() => resourceRecordSchema)),
    dnsRecordCreationState: s.optional(s.lazy(() => dnsRecordCreationStateSchema)),
    validationStatus: s.optional(s.lazy(() => validationStatusSchema)),
  },
  { additionalProperties: s.json() },
);
