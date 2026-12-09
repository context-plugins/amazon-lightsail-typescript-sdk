import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPairSchema, type KeyPair } from "./key-pair.js";

export type GetKeyPairResult = {
  keyPair?: KeyPair;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyPairResultSchema: Schema<GetKeyPairResult> = s.object<GetKeyPairResult>(
  {
    keyPair: s.optional(s.lazy(() => keyPairSchema)),
  },
  { additionalProperties: s.json() },
);
