import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateRelationalDatabaseSnapshot = {
  Lightsail20161128CreateRelationalDatabaseSnapshot: "Lightsail_20161128.CreateRelationalDatabaseSnapshot",
} as const;
export type XAmzTargetCreateRelationalDatabaseSnapshot =
  | (typeof XAmzTargetCreateRelationalDatabaseSnapshot)[keyof typeof XAmzTargetCreateRelationalDatabaseSnapshot]
  | (string & {});

export const xAmzTargetCreateRelationalDatabaseSnapshotSchema: EnumSchema<XAmzTargetCreateRelationalDatabaseSnapshot> =
  s.enumOf<XAmzTargetCreateRelationalDatabaseSnapshot>(XAmzTargetCreateRelationalDatabaseSnapshot);
