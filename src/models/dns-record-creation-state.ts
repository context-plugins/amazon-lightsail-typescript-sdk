import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type DnsRecordCreationState = {
  /**
   * The status code for the automated DNS record creation. Following are the possible values:
   * SUCCEEDED - The validation records were successfully added to the domain. STARTED - The
   * automatic DNS record creation has started. FAILED - The validation records failed to be added
   * to the domain.
   */
  code?: Code;
  /** The message that describes the reason for the status code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dnsRecordCreationStateSchema: Schema<DnsRecordCreationState> = s.object<DnsRecordCreationState>(
  {
    code: s.optional(s.lazy(() => codeSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
