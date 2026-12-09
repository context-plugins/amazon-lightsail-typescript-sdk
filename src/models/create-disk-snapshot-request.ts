import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDiskSnapshotRequest = {
  /**
   * The unique name of the source disk (Disk-Virginia-1). This parameter cannot be defined together
   * with the instance name parameter. The disk name and instance name parameters are mutually
   * exclusive.
   */
  diskName?: string;
  /** The name of the destination disk snapshot (my-disk-snapshot) based on the source disk. */
  diskSnapshotName: string;
  /**
   * The unique name of the source instance (Amazon_Linux-512MB-Virginia-1). When this is defined, a
   * snapshot of the instance's system volume is created. This parameter cannot be defined together
   * with the disk name parameter. The instance name and disk name parameters are mutually
   * exclusive.
   */
  instanceName?: string;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDiskSnapshotRequestSchema: Schema<CreateDiskSnapshotRequest> =
  s.object<CreateDiskSnapshotRequest>(
    {
      diskName: s.optional(s.string()),
      diskSnapshotName: s.string(),
      instanceName: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
