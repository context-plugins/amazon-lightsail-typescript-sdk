import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDisk = {
  Lightsail20161128GetDisk: "Lightsail_20161128.GetDisk",
} as const;
export type XAmzTargetGetDisk = (typeof XAmzTargetGetDisk)[keyof typeof XAmzTargetGetDisk] | (string & {});

export const xAmzTargetGetDiskSchema: EnumSchema<XAmzTargetGetDisk> =
  s.enumOf<XAmzTargetGetDisk>(XAmzTargetGetDisk);
