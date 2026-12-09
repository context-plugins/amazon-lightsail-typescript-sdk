import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalDatabaseSnapshotSchema,
  type RelationalDatabaseSnapshot,
} from "./relational-database-snapshot.js";

export type GetRelationalDatabaseSnapshotResult = {
  relationalDatabaseSnapshot?: RelationalDatabaseSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseSnapshotResultSchema: Schema<GetRelationalDatabaseSnapshotResult> =
  s.object<GetRelationalDatabaseSnapshotResult>(
    {
      relationalDatabaseSnapshot: s.optional(s.lazy(() => relationalDatabaseSnapshotSchema)),
    },
    { additionalProperties: s.json() },
  );
