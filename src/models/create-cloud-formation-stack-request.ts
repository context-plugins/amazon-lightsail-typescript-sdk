import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceEntrySchema, type InstanceEntry } from "./instance-entry.js";

export type CreateCloudFormationStackRequest = {
  /**
   * An array of parameters that will be used to create the new Amazon EC2 instance. You can only
   * pass one instance entry at a time in this array. You will get an invalid parameter error if you
   * pass more than one instance entry in this array.
   */
  instances: InstanceEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCloudFormationStackRequestSchema: Schema<CreateCloudFormationStackRequest> =
  s.object<CreateCloudFormationStackRequest>(
    {
      instances: s.array(s.lazy(() => instanceEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
