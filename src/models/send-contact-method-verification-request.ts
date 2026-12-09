import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendContactMethodVerificationRequest = {
  /** The protocol to verify, such as Email or SMS (text messaging). @default "Email" */
  protocol?: "Email";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendContactMethodVerificationRequestSchema: Schema<SendContactMethodVerificationRequest> =
  s.object<SendContactMethodVerificationRequest>(
    {
      protocol: s.defaulted(s.literal("Email"), "Email"),
    },
    { additionalProperties: s.json() },
  );
