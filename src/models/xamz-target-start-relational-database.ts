import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartRelationalDatabase = {
  Lightsail20161128StartRelationalDatabase: "Lightsail_20161128.StartRelationalDatabase",
} as const;
export type XAmzTargetStartRelationalDatabase =
  | (typeof XAmzTargetStartRelationalDatabase)[keyof typeof XAmzTargetStartRelationalDatabase]
  | (string & {});

export const xAmzTargetStartRelationalDatabaseSchema: EnumSchema<XAmzTargetStartRelationalDatabase> =
  s.enumOf<XAmzTargetStartRelationalDatabase>(XAmzTargetStartRelationalDatabase);
