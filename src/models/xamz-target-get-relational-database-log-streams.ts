import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseLogStreams = {
  Lightsail20161128GetRelationalDatabaseLogStreams: "Lightsail_20161128.GetRelationalDatabaseLogStreams",
} as const;
export type XAmzTargetGetRelationalDatabaseLogStreams =
  | (typeof XAmzTargetGetRelationalDatabaseLogStreams)[keyof typeof XAmzTargetGetRelationalDatabaseLogStreams]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseLogStreamsSchema: EnumSchema<XAmzTargetGetRelationalDatabaseLogStreams> =
  s.enumOf<XAmzTargetGetRelationalDatabaseLogStreams>(XAmzTargetGetRelationalDatabaseLogStreams);
