import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCopySnapshot = {
  Lightsail20161128CopySnapshot: "Lightsail_20161128.CopySnapshot",
} as const;
export type XAmzTargetCopySnapshot =
  | (typeof XAmzTargetCopySnapshot)[keyof typeof XAmzTargetCopySnapshot]
  | (string & {});

export const xAmzTargetCopySnapshotSchema: EnumSchema<XAmzTargetCopySnapshot> =
  s.enumOf<XAmzTargetCopySnapshot>(XAmzTargetCopySnapshot);
