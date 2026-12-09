import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that will be deleted, such as Email or SMS (text messaging). To delete an Email and
 * an SMS contact method if you added both, you must run separate DeleteContactMethod actions to
 * delete each protocol.
 */
export const ProtocolDeleteContactMethodRequest = {
  Email: "Email",
  Sms: "SMS",
} as const;
export type ProtocolDeleteContactMethodRequest =
  | (typeof ProtocolDeleteContactMethodRequest)[keyof typeof ProtocolDeleteContactMethodRequest]
  | (string & {});

export const protocolDeleteContactMethodRequestSchema: EnumSchema<ProtocolDeleteContactMethodRequest> =
  s.enumOf<ProtocolDeleteContactMethodRequest>(ProtocolDeleteContactMethodRequest);
