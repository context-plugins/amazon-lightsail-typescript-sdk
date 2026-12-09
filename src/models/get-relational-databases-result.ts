import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationalDatabaseSchema, type RelationalDatabase } from "./relational-database.js";

export type GetRelationalDatabasesResult = {
  /** An object describing the result of your get relational databases request. */
  relationalDatabases?: RelationalDatabase[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetRelationalDatabases request and specify the next page token using the pageToken
   * parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabasesResultSchema: Schema<GetRelationalDatabasesResult> =
  s.object<GetRelationalDatabasesResult>(
    {
      relationalDatabases: s.optional(s.array(s.lazy(() => relationalDatabaseSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
