import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailabilityZone = {
  /** The name of the Availability Zone. The format is us-east-2a (case-sensitive). */
  zoneName?: string;
  /** The state of the Availability Zone. */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneSchema: Schema<AvailabilityZone> = s.object<AvailabilityZone>(
  {
    zoneName: s.optional(s.string()),
    state: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
