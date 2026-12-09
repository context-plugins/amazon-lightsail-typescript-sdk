import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRelationalDatabase = {
  Lightsail20161128UpdateRelationalDatabase: "Lightsail_20161128.UpdateRelationalDatabase",
} as const;
export type XAmzTargetUpdateRelationalDatabase =
  | (typeof XAmzTargetUpdateRelationalDatabase)[keyof typeof XAmzTargetUpdateRelationalDatabase]
  | (string & {});

export const xAmzTargetUpdateRelationalDatabaseSchema: EnumSchema<XAmzTargetUpdateRelationalDatabase> =
  s.enumOf<XAmzTargetUpdateRelationalDatabase>(XAmzTargetUpdateRelationalDatabase);
