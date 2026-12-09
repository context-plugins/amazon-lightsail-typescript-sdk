import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Lightsail resource type (ExportSnapshotRecord). */
export const ResourceTypeCloudFormationStackRecordSourceInfo = {
  ExportSnapshotRecord: "ExportSnapshotRecord",
} as const;
export type ResourceTypeCloudFormationStackRecordSourceInfo =
  | (typeof ResourceTypeCloudFormationStackRecordSourceInfo)[keyof typeof ResourceTypeCloudFormationStackRecordSourceInfo]
  | (string & {});

export const resourceTypeCloudFormationStackRecordSourceInfoSchema: EnumSchema<ResourceTypeCloudFormationStackRecordSourceInfo> =
  s.enumOf<ResourceTypeCloudFormationStackRecordSourceInfo>(ResourceTypeCloudFormationStackRecordSourceInfo);
