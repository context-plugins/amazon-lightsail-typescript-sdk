import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDiskFromSnapshot = {
  Lightsail20161128CreateDiskFromSnapshot: "Lightsail_20161128.CreateDiskFromSnapshot",
} as const;
export type XAmzTargetCreateDiskFromSnapshot =
  | (typeof XAmzTargetCreateDiskFromSnapshot)[keyof typeof XAmzTargetCreateDiskFromSnapshot]
  | (string & {});

export const xAmzTargetCreateDiskFromSnapshotSchema: EnumSchema<XAmzTargetCreateDiskFromSnapshot> =
  s.enumOf<XAmzTargetCreateDiskFromSnapshot>(XAmzTargetCreateDiskFromSnapshot);
