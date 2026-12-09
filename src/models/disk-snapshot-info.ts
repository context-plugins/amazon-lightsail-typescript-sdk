import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiskSnapshotInfo = {
  /** The size of the disk in GB (32). */
  sizeInGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskSnapshotInfoSchema: Schema<DiskSnapshotInfo> = s.object<DiskSnapshotInfo>(
  {
    sizeInGb: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
