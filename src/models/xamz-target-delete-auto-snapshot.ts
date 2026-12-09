import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAutoSnapshot = {
  Lightsail20161128DeleteAutoSnapshot: "Lightsail_20161128.DeleteAutoSnapshot",
} as const;
export type XAmzTargetDeleteAutoSnapshot =
  | (typeof XAmzTargetDeleteAutoSnapshot)[keyof typeof XAmzTargetDeleteAutoSnapshot]
  | (string & {});

export const xAmzTargetDeleteAutoSnapshotSchema: EnumSchema<XAmzTargetDeleteAutoSnapshot> =
  s.enumOf<XAmzTargetDeleteAutoSnapshot>(XAmzTargetDeleteAutoSnapshot);
