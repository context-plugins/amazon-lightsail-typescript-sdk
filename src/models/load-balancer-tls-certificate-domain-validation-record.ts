import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loadBalancerTlsCertificateDnsRecordCreationStateSchema,
  type LoadBalancerTlsCertificateDnsRecordCreationState,
} from "./load-balancer-tls-certificate-dns-record-creation-state.js";
import {
  validationStatusLoadBalancerTlsCertificateDomainValidationRecordSchema,
  type ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord,
} from "./validation-status-load-balancer-tls-certificate-domain-validation-record.js";

export type LoadBalancerTlsCertificateDomainValidationRecord = {
  /** A fully qualified domain name in the certificate. For example, example.com. */
  name?: string;
  /** The type of validation record. For example, CNAME for domain validation. */
  type?: string;
  /** The value for that type. */
  value?: string;
  /** The validation status. Valid values are listed below. */
  validationStatus?: ValidationStatusLoadBalancerTlsCertificateDomainValidationRecord;
  /** The domain name against which your SSL/TLS certificate was validated. */
  domainName?: string;
  dnsRecordCreationState?: LoadBalancerTlsCertificateDnsRecordCreationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsCertificateDomainValidationRecordSchema: Schema<LoadBalancerTlsCertificateDomainValidationRecord> =
  s.object<LoadBalancerTlsCertificateDomainValidationRecord>(
    {
      name: s.optional(s.string()),
      type: s.optional(s.string()),
      value: s.optional(s.string()),
      validationStatus: s.optional(
        s.lazy(() => validationStatusLoadBalancerTlsCertificateDomainValidationRecordSchema),
      ),
      domainName: s.optional(s.string()),
      dnsRecordCreationState: s.optional(
        s.lazy(() => loadBalancerTlsCertificateDnsRecordCreationStateSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
