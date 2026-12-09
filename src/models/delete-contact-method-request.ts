import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolDeleteContactMethodRequestSchema,
  type ProtocolDeleteContactMethodRequest,
} from "./protocol-delete-contact-method-request.js";

export type DeleteContactMethodRequest = {
  /**
   * The protocol that will be deleted, such as Email or SMS (text messaging). To delete an Email
   * and an SMS contact method if you added both, you must run separate DeleteContactMethod actions
   * to delete each protocol.
   */
  protocol: ProtocolDeleteContactMethodRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContactMethodRequestSchema: Schema<DeleteContactMethodRequest> =
  s.object<DeleteContactMethodRequest>(
    {
      protocol: protocolDeleteContactMethodRequestSchema,
    },
    { additionalProperties: s.json() },
  );
