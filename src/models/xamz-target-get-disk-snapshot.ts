import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDiskSnapshot = {
  Lightsail20161128GetDiskSnapshot: "Lightsail_20161128.GetDiskSnapshot",
} as const;
export type XAmzTargetGetDiskSnapshot =
  | (typeof XAmzTargetGetDiskSnapshot)[keyof typeof XAmzTargetGetDiskSnapshot]
  | (string & {});

export const xAmzTargetGetDiskSnapshotSchema: EnumSchema<XAmzTargetGetDiskSnapshot> =
  s.enumOf<XAmzTargetGetDiskSnapshot>(XAmzTargetGetDiskSnapshot);
