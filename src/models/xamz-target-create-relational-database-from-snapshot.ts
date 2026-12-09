import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateRelationalDatabaseFromSnapshot = {
  Lightsail20161128CreateRelationalDatabaseFromSnapshot:
    "Lightsail_20161128.CreateRelationalDatabaseFromSnapshot",
} as const;
export type XAmzTargetCreateRelationalDatabaseFromSnapshot =
  | (typeof XAmzTargetCreateRelationalDatabaseFromSnapshot)[keyof typeof XAmzTargetCreateRelationalDatabaseFromSnapshot]
  | (string & {});

export const xAmzTargetCreateRelationalDatabaseFromSnapshotSchema: EnumSchema<XAmzTargetCreateRelationalDatabaseFromSnapshot> =
  s.enumOf<XAmzTargetCreateRelationalDatabaseFromSnapshot>(XAmzTargetCreateRelationalDatabaseFromSnapshot);
