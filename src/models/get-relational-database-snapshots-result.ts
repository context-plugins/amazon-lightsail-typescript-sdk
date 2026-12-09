import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalDatabaseSnapshotSchema,
  type RelationalDatabaseSnapshot,
} from "./relational-database-snapshot.js";

export type GetRelationalDatabaseSnapshotsResult = {
  /** An object describing the result of your get relational database snapshots request. */
  relationalDatabaseSnapshots?: RelationalDatabaseSnapshot[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetRelationalDatabaseSnapshots request and specify the next page token using the
   * pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseSnapshotsResultSchema: Schema<GetRelationalDatabaseSnapshotsResult> =
  s.object<GetRelationalDatabaseSnapshotsResult>(
    {
      relationalDatabaseSnapshots: s.optional(s.array(s.lazy(() => relationalDatabaseSnapshotSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
