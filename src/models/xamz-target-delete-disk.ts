import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDisk = {
  Lightsail20161128DeleteDisk: "Lightsail_20161128.DeleteDisk",
} as const;
export type XAmzTargetDeleteDisk =
  | (typeof XAmzTargetDeleteDisk)[keyof typeof XAmzTargetDeleteDisk]
  | (string & {});

export const xAmzTargetDeleteDiskSchema: EnumSchema<XAmzTargetDeleteDisk> =
  s.enumOf<XAmzTargetDeleteDisk>(XAmzTargetDeleteDisk);
