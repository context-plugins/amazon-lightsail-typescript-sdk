import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseRequest = {
  /** The name of the database that you are looking up. */
  relationalDatabaseName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseRequestSchema: Schema<GetRelationalDatabaseRequest> =
  s.object<GetRelationalDatabaseRequest>(
    {
      relationalDatabaseName: s.string(),
    },
    { additionalProperties: s.json() },
  );
