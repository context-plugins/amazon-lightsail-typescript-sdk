import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnRequestSchema, type AddOnRequest } from "./add-on-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDiskFromSnapshotRequest = {
  /** The unique Lightsail disk name (my-disk). */
  diskName: string;
  /**
   * The name of the disk snapshot (my-snapshot) from which to create the new storage disk.
   * Constraint: This parameter cannot be defined together with the source disk name parameter. The
   * disk snapshot name and source disk name parameters are mutually exclusive.
   */
  diskSnapshotName?: string;
  /**
   * The Availability Zone where you want to create the disk (us-east-2a). Choose the same
   * Availability Zone as the Lightsail instance where you want to create the disk. Use the
   * GetRegions operation to list the Availability Zones where Lightsail is currently available.
   */
  availabilityZone: string;
  /** The size of the disk in GB (32). */
  sizeInGb: number;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** An array of objects that represent the add-ons to enable for the new disk. */
  addOns?: AddOnRequest[];
  /**
   * The name of the source disk from which the source automatic snapshot was created. Constraints:
   * This parameter cannot be defined together with the disk snapshot name parameter. The source
   * disk name and disk snapshot name parameters are mutually exclusive. Define this parameter only
   * when creating a new disk from an automatic snapshot. For more information, see the Amazon
   * Lightsail Developer Guide.
   */
  sourceDiskName?: string;
  /**
   * The date of the automatic snapshot to use for the new disk. Use the get auto snapshots
   * operation to identify the dates of the available automatic snapshots. Constraints: Must be
   * specified in YYYY-MM-DD format. This parameter cannot be defined together with the use latest
   * restorable auto snapshot parameter. The restore date and use latest restorable auto snapshot
   * parameters are mutually exclusive. Define this parameter only when creating a new disk from an
   * automatic snapshot. For more information, see the Amazon Lightsail Developer Guide.
   */
  restoreDate?: string;
  /**
   * A Boolean value to indicate whether to use the latest available automatic snapshot.
   * Constraints: This parameter cannot be defined together with the restore date parameter. The use
   * latest restorable auto snapshot and restore date parameters are mutually exclusive. Define this
   * parameter only when creating a new disk from an automatic snapshot. For more information, see
   * the Amazon Lightsail Developer Guide.
   */
  useLatestRestorableAutoSnapshot?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDiskFromSnapshotRequestSchema: Schema<CreateDiskFromSnapshotRequest> =
  s.object<CreateDiskFromSnapshotRequest>(
    {
      diskName: s.string(),
      diskSnapshotName: s.optional(s.string()),
      availabilityZone: s.string(),
      sizeInGb: s.int(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      addOns: s.optional(s.array(s.lazy(() => addOnRequestSchema))),
      sourceDiskName: s.optional(s.string()),
      restoreDate: s.optional(s.string()),
      useLatestRestorableAutoSnapshot: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
