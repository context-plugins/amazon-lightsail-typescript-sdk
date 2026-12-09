import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseSnapshots = {
  Lightsail20161128GetRelationalDatabaseSnapshots: "Lightsail_20161128.GetRelationalDatabaseSnapshots",
} as const;
export type XAmzTargetGetRelationalDatabaseSnapshots =
  | (typeof XAmzTargetGetRelationalDatabaseSnapshots)[keyof typeof XAmzTargetGetRelationalDatabaseSnapshots]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseSnapshotsSchema: EnumSchema<XAmzTargetGetRelationalDatabaseSnapshots> =
  s.enumOf<XAmzTargetGetRelationalDatabaseSnapshots>(XAmzTargetGetRelationalDatabaseSnapshots);
