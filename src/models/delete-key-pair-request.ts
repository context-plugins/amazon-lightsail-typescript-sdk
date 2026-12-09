import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteKeyPairRequest = {
  /** The name of the key pair to delete. */
  keyPairName: string;
  /**
   * The RSA fingerprint of the Lightsail default key pair to delete. The expectedFingerprint
   * parameter is required only when specifying to delete a Lightsail default key pair.
   */
  expectedFingerprint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKeyPairRequestSchema: Schema<DeleteKeyPairRequest> = s.object<DeleteKeyPairRequest>(
  {
    keyPairName: s.string(),
    expectedFingerprint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
