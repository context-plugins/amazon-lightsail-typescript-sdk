import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportSnapshotRequest = {
  /** The name of the instance or disk snapshot to be exported to Amazon EC2. */
  sourceSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSnapshotRequestSchema: Schema<ExportSnapshotRequest> = s.object<ExportSnapshotRequest>(
  {
    sourceSnapshotName: s.string(),
  },
  { additionalProperties: s.json() },
);
