import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseLogEvents = {
  Lightsail20161128GetRelationalDatabaseLogEvents: "Lightsail_20161128.GetRelationalDatabaseLogEvents",
} as const;
export type XAmzTargetGetRelationalDatabaseLogEvents =
  | (typeof XAmzTargetGetRelationalDatabaseLogEvents)[keyof typeof XAmzTargetGetRelationalDatabaseLogEvents]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseLogEventsSchema: EnumSchema<XAmzTargetGetRelationalDatabaseLogEvents> =
  s.enumOf<XAmzTargetGetRelationalDatabaseLogEvents>(XAmzTargetGetRelationalDatabaseLogEvents);
