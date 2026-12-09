import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol that your Amazon Lightsail distribution uses when establishing a connection with
 * your origin to pull content.
 */
export const ProtocolPolicy = {
  HttpOnly: "http-only",
  HttpsOnly: "https-only",
} as const;
export type ProtocolPolicy = (typeof ProtocolPolicy)[keyof typeof ProtocolPolicy] | (string & {});

export const protocolPolicySchema: EnumSchema<ProtocolPolicy> = s.enumOf<ProtocolPolicy>(ProtocolPolicy);
