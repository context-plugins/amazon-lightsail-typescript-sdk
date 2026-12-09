import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRelationalDatabase = {
  Lightsail20161128DeleteRelationalDatabase: "Lightsail_20161128.DeleteRelationalDatabase",
} as const;
export type XAmzTargetDeleteRelationalDatabase =
  | (typeof XAmzTargetDeleteRelationalDatabase)[keyof typeof XAmzTargetDeleteRelationalDatabase]
  | (string & {});

export const xAmzTargetDeleteRelationalDatabaseSchema: EnumSchema<XAmzTargetDeleteRelationalDatabase> =
  s.enumOf<XAmzTargetDeleteRelationalDatabase>(XAmzTargetDeleteRelationalDatabase);
