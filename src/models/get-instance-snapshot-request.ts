import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstanceSnapshotRequest = {
  /** The name of the snapshot for which you are requesting information. */
  instanceSnapshotName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceSnapshotRequestSchema: Schema<GetInstanceSnapshotRequest> =
  s.object<GetInstanceSnapshotRequest>(
    {
      instanceSnapshotName: s.string(),
    },
    { additionalProperties: s.json() },
  );
