import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol to use to connect to your instance. Defaults to ssh. */
export const ProtocolGetInstanceAccessDetailsRequest = {
  Ssh: "ssh",
  Rdp: "rdp",
} as const;
export type ProtocolGetInstanceAccessDetailsRequest =
  | (typeof ProtocolGetInstanceAccessDetailsRequest)[keyof typeof ProtocolGetInstanceAccessDetailsRequest]
  | (string & {});

export const protocolGetInstanceAccessDetailsRequestSchema: EnumSchema<ProtocolGetInstanceAccessDetailsRequest> =
  s.enumOf<ProtocolGetInstanceAccessDetailsRequest>(ProtocolGetInstanceAccessDetailsRequest);
