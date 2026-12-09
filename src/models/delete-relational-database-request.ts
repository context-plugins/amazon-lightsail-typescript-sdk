import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRelationalDatabaseRequest = {
  /** The name of the database that you are deleting. */
  relationalDatabaseName: string;
  /**
   * Determines whether a final database snapshot is created before your database is deleted. If
   * true is specified, no database snapshot is created. If false is specified, a database snapshot
   * is created before your database is deleted. You must specify the final relational database
   * snapshot name parameter if the skip final snapshot parameter is false. Default: false
   */
  skipFinalSnapshot?: boolean;
  /**
   * The name of the database snapshot created if skip final snapshot is false, which is the default
   * value for that parameter. Specifying this parameter and also specifying the skip final snapshot
   * parameter to true results in an error. Constraints: Must contain from 2 to 255 alphanumeric
   * characters, or hyphens. The first and last character must be a letter or number.
   */
  finalRelationalDatabaseSnapshotName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRelationalDatabaseRequestSchema: Schema<DeleteRelationalDatabaseRequest> =
  s.object<DeleteRelationalDatabaseRequest>(
    {
      relationalDatabaseName: s.string(),
      skipFinalSnapshot: s.optional(s.boolean()),
      finalRelationalDatabaseSnapshotName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
