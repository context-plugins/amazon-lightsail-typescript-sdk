import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDiskSnapshotRequest = {
  /** The name of the disk snapshot you want to delete (my-disk-snapshot). */
  diskSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDiskSnapshotRequestSchema: Schema<DeleteDiskSnapshotRequest> =
  s.object<DeleteDiskSnapshotRequest>(
    {
      diskSnapshotName: s.string(),
    },
    { additionalProperties: s.json() },
  );
