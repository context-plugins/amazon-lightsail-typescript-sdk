import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDiskSnapshot = {
  Lightsail20161128CreateDiskSnapshot: "Lightsail_20161128.CreateDiskSnapshot",
} as const;
export type XAmzTargetCreateDiskSnapshot =
  | (typeof XAmzTargetCreateDiskSnapshot)[keyof typeof XAmzTargetCreateDiskSnapshot]
  | (string & {});

export const xAmzTargetCreateDiskSnapshotSchema: EnumSchema<XAmzTargetCreateDiskSnapshot> =
  s.enumOf<XAmzTargetCreateDiskSnapshot>(XAmzTargetCreateDiskSnapshot);
