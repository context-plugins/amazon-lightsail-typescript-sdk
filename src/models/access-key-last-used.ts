import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessKeyLastUsed = {
  /**
   * The date and time when the access key was most recently used. This value is null if the access
   * key has not been used.
   */
  lastUsedDate?: Date;
  /**
   * The Amazon Web Services Region where this access key was most recently used. This value is N/A
   * if the access key has not been used.
   */
  region?: string;
  /**
   * The name of the Amazon Web Services service with which this access key was most recently used.
   * This value is N/A if the access key has not been used.
   */
  serviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeyLastUsedSchema: Schema<AccessKeyLastUsed> = s.object<AccessKeyLastUsed>(
  {
    lastUsedDate: s.optional(s.dateTime()),
    region: s.optional(s.string()),
    serviceName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
