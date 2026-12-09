import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolGetContactMethodsRequestSchema,
  type ProtocolGetContactMethodsRequest,
} from "./protocol-get-contact-methods-request.js";

export type GetContactMethodsRequest = {
  /**
   * The protocols used to send notifications, such as Email, or SMS (text messaging). Specify a
   * protocol in your request to return information about a specific contact method protocol.
   */
  protocols?: ProtocolGetContactMethodsRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactMethodsRequestSchema: Schema<GetContactMethodsRequest> =
  s.object<GetContactMethodsRequest>(
    {
      protocols: s.optional(s.array(s.lazy(() => protocolGetContactMethodsRequestSchema))),
    },
    { additionalProperties: s.json() },
  );
