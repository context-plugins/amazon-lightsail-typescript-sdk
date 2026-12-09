import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseLogStreamsRequest = {
  /** The name of your database for which to get log streams. */
  relationalDatabaseName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseLogStreamsRequestSchema: Schema<GetRelationalDatabaseLogStreamsRequest> =
  s.object<GetRelationalDatabaseLogStreamsRequest>(
    {
      relationalDatabaseName: s.string(),
    },
    { additionalProperties: s.json() },
  );
