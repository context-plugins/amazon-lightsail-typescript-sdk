import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceSnapshots = {
  Lightsail20161128GetInstanceSnapshots: "Lightsail_20161128.GetInstanceSnapshots",
} as const;
export type XAmzTargetGetInstanceSnapshots =
  | (typeof XAmzTargetGetInstanceSnapshots)[keyof typeof XAmzTargetGetInstanceSnapshots]
  | (string & {});

export const xAmzTargetGetInstanceSnapshotsSchema: EnumSchema<XAmzTargetGetInstanceSnapshots> =
  s.enumOf<XAmzTargetGetInstanceSnapshots>(XAmzTargetGetInstanceSnapshots);
