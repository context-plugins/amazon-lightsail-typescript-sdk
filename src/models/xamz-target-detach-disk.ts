import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachDisk = {
  Lightsail20161128DetachDisk: "Lightsail_20161128.DetachDisk",
} as const;
export type XAmzTargetDetachDisk =
  | (typeof XAmzTargetDetachDisk)[keyof typeof XAmzTargetDetachDisk]
  | (string & {});

export const xAmzTargetDetachDiskSchema: EnumSchema<XAmzTargetDetachDisk> =
  s.enumOf<XAmzTargetDetachDisk>(XAmzTargetDetachDisk);
