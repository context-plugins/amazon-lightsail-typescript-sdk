import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseEvents = {
  Lightsail20161128GetRelationalDatabaseEvents: "Lightsail_20161128.GetRelationalDatabaseEvents",
} as const;
export type XAmzTargetGetRelationalDatabaseEvents =
  | (typeof XAmzTargetGetRelationalDatabaseEvents)[keyof typeof XAmzTargetGetRelationalDatabaseEvents]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseEventsSchema: EnumSchema<XAmzTargetGetRelationalDatabaseEvents> =
  s.enumOf<XAmzTargetGetRelationalDatabaseEvents>(XAmzTargetGetRelationalDatabaseEvents);
