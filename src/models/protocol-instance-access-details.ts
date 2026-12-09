import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol for these Amazon Lightsail instance access details. */
export const ProtocolInstanceAccessDetails = {
  Ssh: "ssh",
  Rdp: "rdp",
} as const;
export type ProtocolInstanceAccessDetails =
  | (typeof ProtocolInstanceAccessDetails)[keyof typeof ProtocolInstanceAccessDetails]
  | (string & {});

export const protocolInstanceAccessDetailsSchema: EnumSchema<ProtocolInstanceAccessDetails> =
  s.enumOf<ProtocolInstanceAccessDetails>(ProtocolInstanceAccessDetails);
