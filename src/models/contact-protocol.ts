import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContactProtocol = {
  Email: "Email",
  Sms: "SMS",
} as const;
export type ContactProtocol = (typeof ContactProtocol)[keyof typeof ContactProtocol] | (string & {});

export const contactProtocolSchema: EnumSchema<ContactProtocol> = s.enumOf<ContactProtocol>(ContactProtocol);
