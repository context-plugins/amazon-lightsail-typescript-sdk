import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstanceSnapshotRequest = {
  /** The name of the snapshot to delete. */
  instanceSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceSnapshotRequestSchema: Schema<DeleteInstanceSnapshotRequest> =
  s.object<DeleteInstanceSnapshotRequest>(
    {
      instanceSnapshotName: s.string(),
    },
    { additionalProperties: s.json() },
  );
