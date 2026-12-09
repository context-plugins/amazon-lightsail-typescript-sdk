import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProtocolGetContactMethodsRequest = {
  Email: "Email",
  Sms: "SMS",
} as const;
export type ProtocolGetContactMethodsRequest =
  | (typeof ProtocolGetContactMethodsRequest)[keyof typeof ProtocolGetContactMethodsRequest]
  | (string & {});

export const protocolGetContactMethodsRequestSchema: EnumSchema<ProtocolGetContactMethodsRequest> =
  s.enumOf<ProtocolGetContactMethodsRequest>(ProtocolGetContactMethodsRequest);
