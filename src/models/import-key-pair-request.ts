import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportKeyPairRequest = {
  /** The name of the key pair for which you want to import the public key. */
  keyPairName: string;
  /** A base64-encoded public key of the ssh-rsa type. */
  publicKeyBase64: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importKeyPairRequestSchema: Schema<ImportKeyPairRequest> = s.object<ImportKeyPairRequest>(
  {
    keyPairName: s.string(),
    publicKeyBase64: s.string(),
  },
  { additionalProperties: s.json() },
);
