import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabase = {
  Lightsail20161128GetRelationalDatabase: "Lightsail_20161128.GetRelationalDatabase",
} as const;
export type XAmzTargetGetRelationalDatabase =
  | (typeof XAmzTargetGetRelationalDatabase)[keyof typeof XAmzTargetGetRelationalDatabase]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseSchema: EnumSchema<XAmzTargetGetRelationalDatabase> =
  s.enumOf<XAmzTargetGetRelationalDatabase>(XAmzTargetGetRelationalDatabase);
