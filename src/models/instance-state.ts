import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceState = {
  /** The status code for the instance. */
  code?: number;
  /** The state of the instance (running or pending). */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStateSchema: Schema<InstanceState> = s.object<InstanceState>(
  {
    code: s.optional(s.int()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
