import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstanceRequest = {
  /** The name of the instance to delete. */
  instanceName: string;
  /** A Boolean value to indicate whether to delete all add-ons for the instance. */
  forceDeleteAddOns?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceRequestSchema: Schema<DeleteInstanceRequest> = s.object<DeleteInstanceRequest>(
  {
    instanceName: s.string(),
    forceDeleteAddOns: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
