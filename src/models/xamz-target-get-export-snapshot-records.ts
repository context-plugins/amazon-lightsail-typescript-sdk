import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetExportSnapshotRecords = {
  Lightsail20161128GetExportSnapshotRecords: "Lightsail_20161128.GetExportSnapshotRecords",
} as const;
export type XAmzTargetGetExportSnapshotRecords =
  | (typeof XAmzTargetGetExportSnapshotRecords)[keyof typeof XAmzTargetGetExportSnapshotRecords]
  | (string & {});

export const xAmzTargetGetExportSnapshotRecordsSchema: EnumSchema<XAmzTargetGetExportSnapshotRecords> =
  s.enumOf<XAmzTargetGetExportSnapshotRecords>(XAmzTargetGetExportSnapshotRecords);
