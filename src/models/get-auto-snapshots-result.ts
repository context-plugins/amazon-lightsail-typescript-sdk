import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoSnapshotDetailsSchema, type AutoSnapshotDetails } from "./auto-snapshot-details.js";
import {
  resourceTypeGetAutoSnapshotsResultSchema,
  type ResourceTypeGetAutoSnapshotsResult,
} from "./resource-type-get-auto-snapshots-result.js";

export type GetAutoSnapshotsResult = {
  /** The name of the source instance or disk for the automatic snapshots. */
  resourceName?: string;
  /** The resource type of the automatic snapshot. The possible values are Instance, and Disk. */
  resourceType?: ResourceTypeGetAutoSnapshotsResult;
  /**
   * An array of objects that describe the automatic snapshots that are available for the specified
   * source instance or disk.
   */
  autoSnapshots?: AutoSnapshotDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoSnapshotsResultSchema: Schema<GetAutoSnapshotsResult> = s.object<GetAutoSnapshotsResult>(
  {
    resourceName: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeGetAutoSnapshotsResultSchema)),
    autoSnapshots: s.optional(s.array(s.lazy(() => autoSnapshotDetailsSchema))),
  },
  { additionalProperties: s.json() },
);
