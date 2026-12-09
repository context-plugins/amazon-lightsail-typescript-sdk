import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationInfo = {
  /** The ID of the resource created at the destination. */
  id?: string;
  /** The destination service of the record. */
  service?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationInfoSchema: Schema<DestinationInfo> = s.object<DestinationInfo>(
  {
    id: s.optional(s.string()),
    service: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
