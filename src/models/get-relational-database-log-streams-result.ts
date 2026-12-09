import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseLogStreamsResult = {
  /** An object describing the result of your get relational database log streams request. */
  logStreams?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseLogStreamsResultSchema: Schema<GetRelationalDatabaseLogStreamsResult> =
  s.object<GetRelationalDatabaseLogStreamsResult>(
    {
      logStreams: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
