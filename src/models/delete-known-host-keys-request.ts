import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteKnownHostKeysRequest = {
  /** The name of the instance for which you want to reset the host key or certificate. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKnownHostKeysRequestSchema: Schema<DeleteKnownHostKeysRequest> =
  s.object<DeleteKnownHostKeysRequest>(
    {
      instanceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
