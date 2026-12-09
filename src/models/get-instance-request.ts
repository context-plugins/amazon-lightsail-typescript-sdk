import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceRequest = {
  /** The name of the instance. */
  instanceName: string;
  /**
   * Specifies whether to include the instance health status checks in the response of your request.
   * When set to true, the response includes the instanceStatus and systemStatus of the instance.
   * When omitted or set to false, the response doesn't include them.
   */
  includeHealthStatus?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceRequestSchema: Schema<GetInstanceRequest> = s.object<GetInstanceRequest>(
  {
    instanceName: s.string(),
    includeHealthStatus: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
