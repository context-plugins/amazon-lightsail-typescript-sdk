import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDisk = {
  Lightsail20161128CreateDisk: "Lightsail_20161128.CreateDisk",
} as const;
export type XAmzTargetCreateDisk =
  | (typeof XAmzTargetCreateDisk)[keyof typeof XAmzTargetCreateDisk]
  | (string & {});

export const xAmzTargetCreateDiskSchema: EnumSchema<XAmzTargetCreateDisk> =
  s.enumOf<XAmzTargetCreateDisk>(XAmzTargetCreateDisk);
