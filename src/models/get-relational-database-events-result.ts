import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relationalDatabaseEventSchema, type RelationalDatabaseEvent } from "./relational-database-event.js";

export type GetRelationalDatabaseEventsResult = {
  /** An object describing the result of your get relational database events request. */
  relationalDatabaseEvents?: RelationalDatabaseEvent[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetRelationalDatabaseEvents request and specify the next page token using the pageToken
   * parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseEventsResultSchema: Schema<GetRelationalDatabaseEventsResult> =
  s.object<GetRelationalDatabaseEventsResult>(
    {
      relationalDatabaseEvents: s.optional(s.array(s.lazy(() => relationalDatabaseEventSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
