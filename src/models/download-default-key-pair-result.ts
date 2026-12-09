import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DownloadDefaultKeyPairResult = {
  /** A base64-encoded public key of the ssh-rsa type. */
  publicKeyBase64?: string;
  /** A base64-encoded RSA private key. */
  privateKeyBase64?: string;
  /** The timestamp when the default key pair was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downloadDefaultKeyPairResultSchema: Schema<DownloadDefaultKeyPairResult> =
  s.object<DownloadDefaultKeyPairResult>(
    {
      publicKeyBase64: s.optional(s.string()),
      privateKeyBase64: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
