import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabases = {
  Lightsail20161128GetRelationalDatabases: "Lightsail_20161128.GetRelationalDatabases",
} as const;
export type XAmzTargetGetRelationalDatabases =
  | (typeof XAmzTargetGetRelationalDatabases)[keyof typeof XAmzTargetGetRelationalDatabases]
  | (string & {});

export const xAmzTargetGetRelationalDatabasesSchema: EnumSchema<XAmzTargetGetRelationalDatabases> =
  s.enumOf<XAmzTargetGetRelationalDatabases>(XAmzTargetGetRelationalDatabases);
