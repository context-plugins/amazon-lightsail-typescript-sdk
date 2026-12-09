import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogEvent = {
  /** The timestamp when the database log event was created. */
  createdAt?: Date;
  /** The message of the database log event. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logEventSchema: Schema<LogEvent> = s.object<LogEvent>(
  {
    createdAt: s.optional(s.dateTime()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
