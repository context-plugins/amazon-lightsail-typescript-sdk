import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseSnapshotRequest = {
  /** The name of the database snapshot for which to get information. */
  relationalDatabaseSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseSnapshotRequestSchema: Schema<GetRelationalDatabaseSnapshotRequest> =
  s.object<GetRelationalDatabaseSnapshotRequest>(
    {
      relationalDatabaseSnapshotName: s.string(),
    },
    { additionalProperties: s.json() },
  );
