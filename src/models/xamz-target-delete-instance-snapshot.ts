import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInstanceSnapshot = {
  Lightsail20161128DeleteInstanceSnapshot: "Lightsail_20161128.DeleteInstanceSnapshot",
} as const;
export type XAmzTargetDeleteInstanceSnapshot =
  | (typeof XAmzTargetDeleteInstanceSnapshot)[keyof typeof XAmzTargetDeleteInstanceSnapshot]
  | (string & {});

export const xAmzTargetDeleteInstanceSnapshotSchema: EnumSchema<XAmzTargetDeleteInstanceSnapshot> =
  s.enumOf<XAmzTargetDeleteInstanceSnapshot>(XAmzTargetDeleteInstanceSnapshot);
