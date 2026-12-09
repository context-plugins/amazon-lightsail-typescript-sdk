import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetKeyPairRequest = {
  /** The name of the key pair for which you are requesting information. */
  keyPairName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyPairRequestSchema: Schema<GetKeyPairRequest> = s.object<GetKeyPairRequest>(
  {
    keyPairName: s.string(),
  },
  { additionalProperties: s.json() },
);
