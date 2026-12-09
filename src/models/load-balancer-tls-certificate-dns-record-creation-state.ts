import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeLoadBalancerTlsCertificateDnsRecordCreationStateSchema,
  type CodeLoadBalancerTlsCertificateDnsRecordCreationState,
} from "./code-load-balancer-tls-certificate-dns-record-creation-state.js";

export type LoadBalancerTlsCertificateDnsRecordCreationState = {
  /**
   * The status code for the automated DNS record creation. Following are the possible values:
   * SUCCEEDED - The validation records were successfully added. STARTED - The automatic DNS record
   * creation has started. FAILED - The validation record addition failed.
   */
  code?: CodeLoadBalancerTlsCertificateDnsRecordCreationState;
  /** The message that describes the reason for the status code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsCertificateDnsRecordCreationStateSchema: Schema<LoadBalancerTlsCertificateDnsRecordCreationState> =
  s.object<LoadBalancerTlsCertificateDnsRecordCreationState>(
    {
      code: s.optional(s.lazy(() => codeLoadBalancerTlsCertificateDnsRecordCreationStateSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
