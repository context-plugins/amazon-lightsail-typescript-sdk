import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDiskSnapshotRequest = {
  /** The name of the disk snapshot (my-disk-snapshot). */
  diskSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiskSnapshotRequestSchema: Schema<GetDiskSnapshotRequest> = s.object<GetDiskSnapshotRequest>(
  {
    diskSnapshotName: s.string(),
  },
  { additionalProperties: s.json() },
);
