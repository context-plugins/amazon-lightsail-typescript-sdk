import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceStateRequest = {
  /** The name of the instance to get state information about. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceStateRequestSchema: Schema<GetInstanceStateRequest> =
  s.object<GetInstanceStateRequest>(
    {
      instanceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
