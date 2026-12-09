import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopRelationalDatabaseRequest = {
  /** The name of your database to stop. */
  relationalDatabaseName: string;
  /** The name of your new database snapshot to be created before stopping your database. */
  relationalDatabaseSnapshotName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopRelationalDatabaseRequestSchema: Schema<StopRelationalDatabaseRequest> =
  s.object<StopRelationalDatabaseRequest>(
    {
      relationalDatabaseName: s.string(),
      relationalDatabaseSnapshotName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
