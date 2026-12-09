import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateInstancesFromSnapshot = {
  Lightsail20161128CreateInstancesFromSnapshot: "Lightsail_20161128.CreateInstancesFromSnapshot",
} as const;
export type XAmzTargetCreateInstancesFromSnapshot =
  | (typeof XAmzTargetCreateInstancesFromSnapshot)[keyof typeof XAmzTargetCreateInstancesFromSnapshot]
  | (string & {});

export const xAmzTargetCreateInstancesFromSnapshotSchema: EnumSchema<XAmzTargetCreateInstancesFromSnapshot> =
  s.enumOf<XAmzTargetCreateInstancesFromSnapshot>(XAmzTargetCreateInstancesFromSnapshot);
