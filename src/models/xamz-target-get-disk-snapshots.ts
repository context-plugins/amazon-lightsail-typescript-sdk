import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDiskSnapshots = {
  Lightsail20161128GetDiskSnapshots: "Lightsail_20161128.GetDiskSnapshots",
} as const;
export type XAmzTargetGetDiskSnapshots =
  | (typeof XAmzTargetGetDiskSnapshots)[keyof typeof XAmzTargetGetDiskSnapshots]
  | (string & {});

export const xAmzTargetGetDiskSnapshotsSchema: EnumSchema<XAmzTargetGetDiskSnapshots> =
  s.enumOf<XAmzTargetGetDiskSnapshots>(XAmzTargetGetDiskSnapshots);
