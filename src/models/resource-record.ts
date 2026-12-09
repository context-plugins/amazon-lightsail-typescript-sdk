import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceRecord = {
  /** The name of the record. */
  name?: string;
  /** The DNS record type. */
  type?: string;
  /** The value for the DNS record. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceRecordSchema: Schema<ResourceRecord> = s.object<ResourceRecord>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
