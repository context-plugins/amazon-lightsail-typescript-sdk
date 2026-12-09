import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseBlueprints = {
  Lightsail20161128GetRelationalDatabaseBlueprints: "Lightsail_20161128.GetRelationalDatabaseBlueprints",
} as const;
export type XAmzTargetGetRelationalDatabaseBlueprints =
  | (typeof XAmzTargetGetRelationalDatabaseBlueprints)[keyof typeof XAmzTargetGetRelationalDatabaseBlueprints]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseBlueprintsSchema: EnumSchema<XAmzTargetGetRelationalDatabaseBlueprints> =
  s.enumOf<XAmzTargetGetRelationalDatabaseBlueprints>(XAmzTargetGetRelationalDatabaseBlueprints);
