import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSnapshotSchema, type InstanceSnapshot } from "./instance-snapshot.js";

export type GetInstanceSnapshotResult = {
  instanceSnapshot?: InstanceSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceSnapshotResultSchema: Schema<GetInstanceSnapshotResult> =
  s.object<GetInstanceSnapshotResult>(
    {
      instanceSnapshot: s.optional(s.lazy(() => instanceSnapshotSchema)),
    },
    { additionalProperties: s.json() },
  );
