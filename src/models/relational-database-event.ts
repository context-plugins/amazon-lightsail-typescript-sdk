import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationalDatabaseEvent = {
  /** The database that the database event relates to. */
  resource?: string;
  /** The timestamp when the database event was created. */
  createdAt?: Date;
  /** The message of the database event. */
  message?: string;
  /** The category that the database event belongs to. */
  eventCategories?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseEventSchema: Schema<RelationalDatabaseEvent> =
  s.object<RelationalDatabaseEvent>(
    {
      resource: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      message: s.optional(s.string()),
      eventCategories: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
