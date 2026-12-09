import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseSnapshot = {
  Lightsail20161128GetRelationalDatabaseSnapshot: "Lightsail_20161128.GetRelationalDatabaseSnapshot",
} as const;
export type XAmzTargetGetRelationalDatabaseSnapshot =
  | (typeof XAmzTargetGetRelationalDatabaseSnapshot)[keyof typeof XAmzTargetGetRelationalDatabaseSnapshot]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseSnapshotSchema: EnumSchema<XAmzTargetGetRelationalDatabaseSnapshot> =
  s.enumOf<XAmzTargetGetRelationalDatabaseSnapshot>(XAmzTargetGetRelationalDatabaseSnapshot);
