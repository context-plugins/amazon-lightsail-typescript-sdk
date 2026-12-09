import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRelationalDatabaseSnapshot = {
  Lightsail20161128DeleteRelationalDatabaseSnapshot: "Lightsail_20161128.DeleteRelationalDatabaseSnapshot",
} as const;
export type XAmzTargetDeleteRelationalDatabaseSnapshot =
  | (typeof XAmzTargetDeleteRelationalDatabaseSnapshot)[keyof typeof XAmzTargetDeleteRelationalDatabaseSnapshot]
  | (string & {});

export const xAmzTargetDeleteRelationalDatabaseSnapshotSchema: EnumSchema<XAmzTargetDeleteRelationalDatabaseSnapshot> =
  s.enumOf<XAmzTargetDeleteRelationalDatabaseSnapshot>(XAmzTargetDeleteRelationalDatabaseSnapshot);
