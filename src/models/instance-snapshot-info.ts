import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskInfoSchema, type DiskInfo } from "./disk-info.js";

export type InstanceSnapshotInfo = {
  /** The bundle ID from which the source instance was created (micro_x_x). */
  fromBundleId?: string;
  /** The blueprint ID from which the source instance (amazon_linux_2023). */
  fromBlueprintId?: string;
  /** A list of objects describing the disks that were attached to the source instance. */
  fromDiskInfo?: DiskInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSnapshotInfoSchema: Schema<InstanceSnapshotInfo> = s.object<InstanceSnapshotInfo>(
  {
    fromBundleId: s.optional(s.string()),
    fromBlueprintId: s.optional(s.string()),
    fromDiskInfo: s.optional(s.array(s.lazy(() => diskInfoSchema))),
  },
  { additionalProperties: s.json() },
);
