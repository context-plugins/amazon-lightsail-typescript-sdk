import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateInstanceSnapshot = {
  Lightsail20161128CreateInstanceSnapshot: "Lightsail_20161128.CreateInstanceSnapshot",
} as const;
export type XAmzTargetCreateInstanceSnapshot =
  | (typeof XAmzTargetCreateInstanceSnapshot)[keyof typeof XAmzTargetCreateInstanceSnapshot]
  | (string & {});

export const xAmzTargetCreateInstanceSnapshotSchema: EnumSchema<XAmzTargetCreateInstanceSnapshot> =
  s.enumOf<XAmzTargetCreateInstanceSnapshot>(XAmzTargetCreateInstanceSnapshot);
