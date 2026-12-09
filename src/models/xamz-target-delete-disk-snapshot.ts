import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDiskSnapshot = {
  Lightsail20161128DeleteDiskSnapshot: "Lightsail_20161128.DeleteDiskSnapshot",
} as const;
export type XAmzTargetDeleteDiskSnapshot =
  | (typeof XAmzTargetDeleteDiskSnapshot)[keyof typeof XAmzTargetDeleteDiskSnapshot]
  | (string & {});

export const xAmzTargetDeleteDiskSnapshotSchema: EnumSchema<XAmzTargetDeleteDiskSnapshot> =
  s.enumOf<XAmzTargetDeleteDiskSnapshot>(XAmzTargetDeleteDiskSnapshot);
