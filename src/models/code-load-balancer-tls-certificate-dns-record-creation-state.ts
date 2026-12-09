import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code for the automated DNS record creation. Following are the possible values:
 * SUCCEEDED - The validation records were successfully added. STARTED - The automatic DNS record
 * creation has started. FAILED - The validation record addition failed.
 */
export const CodeLoadBalancerTlsCertificateDnsRecordCreationState = {
  Succeeded: "SUCCEEDED",
  Started: "STARTED",
  Failed: "FAILED",
} as const;
export type CodeLoadBalancerTlsCertificateDnsRecordCreationState =
  | (typeof CodeLoadBalancerTlsCertificateDnsRecordCreationState)[keyof typeof CodeLoadBalancerTlsCertificateDnsRecordCreationState]
  | (string & {});

export const codeLoadBalancerTlsCertificateDnsRecordCreationStateSchema: EnumSchema<CodeLoadBalancerTlsCertificateDnsRecordCreationState> =
  s.enumOf<CodeLoadBalancerTlsCertificateDnsRecordCreationState>(
    CodeLoadBalancerTlsCertificateDnsRecordCreationState,
  );
