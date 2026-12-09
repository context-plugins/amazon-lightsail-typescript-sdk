import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRebootRelationalDatabase = {
  Lightsail20161128RebootRelationalDatabase: "Lightsail_20161128.RebootRelationalDatabase",
} as const;
export type XAmzTargetRebootRelationalDatabase =
  | (typeof XAmzTargetRebootRelationalDatabase)[keyof typeof XAmzTargetRebootRelationalDatabase]
  | (string & {});

export const xAmzTargetRebootRelationalDatabaseSchema: EnumSchema<XAmzTargetRebootRelationalDatabase> =
  s.enumOf<XAmzTargetRebootRelationalDatabase>(XAmzTargetRebootRelationalDatabase);
