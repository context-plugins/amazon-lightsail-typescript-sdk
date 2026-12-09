import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RebootInstanceRequest = {
  /** The name of the instance to reboot. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rebootInstanceRequestSchema: Schema<RebootInstanceRequest> = s.object<RebootInstanceRequest>(
  {
    instanceName: s.string(),
  },
  { additionalProperties: s.json() },
);
