import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRelationalDatabaseSnapshotRequest = {
  /** The name of the database snapshot that you are deleting. */
  relationalDatabaseSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRelationalDatabaseSnapshotRequestSchema: Schema<DeleteRelationalDatabaseSnapshotRequest> =
  s.object<DeleteRelationalDatabaseSnapshotRequest>(
    {
      relationalDatabaseSnapshotName: s.string(),
    },
    { additionalProperties: s.json() },
  );
