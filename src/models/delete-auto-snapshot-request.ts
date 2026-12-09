import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAutoSnapshotRequest = {
  /** The name of the source instance or disk from which to delete the automatic snapshot. */
  resourceName: string;
  /**
   * The date of the automatic snapshot to delete in YYYY-MM-DD format. Use the get auto snapshots
   * operation to get the available automatic snapshots for a resource.
   */
  date: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAutoSnapshotRequestSchema: Schema<DeleteAutoSnapshotRequest> =
  s.object<DeleteAutoSnapshotRequest>(
    {
      resourceName: s.string(),
      date: s.string(),
    },
    { additionalProperties: s.json() },
  );
