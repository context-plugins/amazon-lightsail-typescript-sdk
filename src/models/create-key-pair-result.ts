import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPairSchema, type KeyPair } from "./key-pair.js";
import { operationSchema, type Operation } from "./operation.js";

export type CreateKeyPairResult = {
  keyPair?: KeyPair;
  /** A base64-encoded public key of the ssh-rsa type. */
  publicKeyBase64?: string;
  /** A base64-encoded RSA private key. */
  privateKeyBase64?: string;
  operation?: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createKeyPairResultSchema: Schema<CreateKeyPairResult> = s.object<CreateKeyPairResult>(
  {
    keyPair: s.optional(s.lazy(() => keyPairSchema)),
    publicKeyBase64: s.optional(s.string()),
    privateKeyBase64: s.optional(s.string()),
    operation: s.optional(s.lazy(() => operationSchema)),
  },
  { additionalProperties: s.json() },
);
