import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceSnapshot = {
  Lightsail20161128GetInstanceSnapshot: "Lightsail_20161128.GetInstanceSnapshot",
} as const;
export type XAmzTargetGetInstanceSnapshot =
  | (typeof XAmzTargetGetInstanceSnapshot)[keyof typeof XAmzTargetGetInstanceSnapshot]
  | (string & {});

export const xAmzTargetGetInstanceSnapshotSchema: EnumSchema<XAmzTargetGetInstanceSnapshot> =
  s.enumOf<XAmzTargetGetInstanceSnapshot>(XAmzTargetGetInstanceSnapshot);
