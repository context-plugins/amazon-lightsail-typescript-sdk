import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Lightsail resource type (InstanceSnapshot or DiskSnapshot). */
export const ResourceTypeExportSnapshotRecordSourceInfo = {
  InstanceSnapshot: "InstanceSnapshot",
  DiskSnapshot: "DiskSnapshot",
} as const;
export type ResourceTypeExportSnapshotRecordSourceInfo =
  | (typeof ResourceTypeExportSnapshotRecordSourceInfo)[keyof typeof ResourceTypeExportSnapshotRecordSourceInfo]
  | (string & {});

export const resourceTypeExportSnapshotRecordSourceInfoSchema: EnumSchema<ResourceTypeExportSnapshotRecordSourceInfo> =
  s.enumOf<ResourceTypeExportSnapshotRecordSourceInfo>(ResourceTypeExportSnapshotRecordSourceInfo);
