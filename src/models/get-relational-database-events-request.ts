import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseEventsRequest = {
  /** The name of the database from which to get events. */
  relationalDatabaseName: string;
  /**
   * The number of minutes in the past from which to retrieve events. For example, to get all events
   * from the past 2 hours, enter 120. Default: 60 The minimum is 1 and the maximum is 14 days
   * (20160 minutes).
   */
  durationInMinutes?: number;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetRelationalDatabaseEvents request. If your results are paginated, the
   * response will return a next page token that you can specify as the page token in a subsequent
   * request.
   */
  pageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseEventsRequestSchema: Schema<GetRelationalDatabaseEventsRequest> =
  s.object<GetRelationalDatabaseEventsRequest>(
    {
      relationalDatabaseName: s.string(),
      durationInMinutes: s.optional(s.int()),
      pageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
