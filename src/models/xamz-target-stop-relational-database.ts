import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopRelationalDatabase = {
  Lightsail20161128StopRelationalDatabase: "Lightsail_20161128.StopRelationalDatabase",
} as const;
export type XAmzTargetStopRelationalDatabase =
  | (typeof XAmzTargetStopRelationalDatabase)[keyof typeof XAmzTargetStopRelationalDatabase]
  | (string & {});

export const xAmzTargetStopRelationalDatabaseSchema: EnumSchema<XAmzTargetStopRelationalDatabase> =
  s.enumOf<XAmzTargetStopRelationalDatabase>(XAmzTargetStopRelationalDatabase);
