import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceRegionSchema, type SourceRegion } from "./source-region.js";

export type CopySnapshotRequest = {
  /**
   * The name of the source manual snapshot to copy. Constraint: Define this parameter only when
   * copying a manual snapshot as another manual snapshot.
   */
  sourceSnapshotName?: string;
  /**
   * The name of the source instance or disk from which the source automatic snapshot was created.
   * Constraint: Define this parameter only when copying an automatic snapshot as a manual snapshot.
   * For more information, see the Amazon Lightsail Developer Guide.
   */
  sourceResourceName?: string;
  /**
   * The date of the source automatic snapshot to copy. Use the get auto snapshots operation to
   * identify the dates of the available automatic snapshots. Constraints: Must be specified in
   * YYYY-MM-DD format. This parameter cannot be defined together with the use latest restorable
   * auto snapshot parameter. The restore date and use latest restorable auto snapshot parameters
   * are mutually exclusive. Define this parameter only when copying an automatic snapshot as a
   * manual snapshot. For more information, see the Amazon Lightsail Developer Guide.
   */
  restoreDate?: string;
  /**
   * A Boolean value to indicate whether to use the latest available automatic snapshot of the
   * specified source instance or disk. Constraints: This parameter cannot be defined together with
   * the restore date parameter. The use latest restorable auto snapshot and restore date parameters
   * are mutually exclusive. Define this parameter only when copying an automatic snapshot as a
   * manual snapshot. For more information, see the Amazon Lightsail Developer Guide.
   */
  useLatestRestorableAutoSnapshot?: boolean;
  /** The name of the new manual snapshot to be created as a copy. */
  targetSnapshotName: string;
  /** The Amazon Web Services Region where the source manual or automatic snapshot is located. */
  sourceRegion: SourceRegion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copySnapshotRequestSchema: Schema<CopySnapshotRequest> = s.object<CopySnapshotRequest>(
  {
    sourceSnapshotName: s.optional(s.string()),
    sourceResourceName: s.optional(s.string()),
    restoreDate: s.optional(s.string()),
    useLatestRestorableAutoSnapshot: s.optional(s.boolean()),
    targetSnapshotName: s.string(),
    sourceRegion: sourceRegionSchema,
  },
  { additionalProperties: s.json() },
);
