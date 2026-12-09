import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAutoSnapshots = {
  Lightsail20161128GetAutoSnapshots: "Lightsail_20161128.GetAutoSnapshots",
} as const;
export type XAmzTargetGetAutoSnapshots =
  | (typeof XAmzTargetGetAutoSnapshots)[keyof typeof XAmzTargetGetAutoSnapshots]
  | (string & {});

export const xAmzTargetGetAutoSnapshotsSchema: EnumSchema<XAmzTargetGetAutoSnapshots> =
  s.enumOf<XAmzTargetGetAutoSnapshots>(XAmzTargetGetAutoSnapshots);
