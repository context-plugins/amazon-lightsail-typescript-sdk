import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopInstanceRequest = {
  /** The name of the instance (a virtual private server) to stop. */
  instanceName: string;
  /**
   * When set to True, forces a Lightsail instance that is stuck in a stopping state to stop. Only
   * use the force parameter if your instance is stuck in the stopping state. In any other state,
   * your instance should stop normally without adding this parameter to your API request.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopInstanceRequestSchema: Schema<StopInstanceRequest> = s.object<StopInstanceRequest>(
  {
    instanceName: s.string(),
    force: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
