import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationalDatabaseSchema, type RelationalDatabase } from "./relational-database.js";

export type GetRelationalDatabaseResult = {
  relationalDatabase?: RelationalDatabase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseResultSchema: Schema<GetRelationalDatabaseResult> =
  s.object<GetRelationalDatabaseResult>(
    {
      relationalDatabase: s.optional(s.lazy(() => relationalDatabaseSchema)),
    },
    { additionalProperties: s.json() },
  );
