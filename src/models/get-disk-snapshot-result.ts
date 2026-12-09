import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSnapshotSchema, type DiskSnapshot } from "./disk-snapshot.js";

export type GetDiskSnapshotResult = {
  diskSnapshot?: DiskSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiskSnapshotResultSchema: Schema<GetDiskSnapshotResult> = s.object<GetDiskSnapshotResult>(
  {
    diskSnapshot: s.optional(s.lazy(() => diskSnapshotSchema)),
  },
  { additionalProperties: s.json() },
);
