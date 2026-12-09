import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseParameters = {
  Lightsail20161128GetRelationalDatabaseParameters: "Lightsail_20161128.GetRelationalDatabaseParameters",
} as const;
export type XAmzTargetGetRelationalDatabaseParameters =
  | (typeof XAmzTargetGetRelationalDatabaseParameters)[keyof typeof XAmzTargetGetRelationalDatabaseParameters]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseParametersSchema: EnumSchema<XAmzTargetGetRelationalDatabaseParameters> =
  s.enumOf<XAmzTargetGetRelationalDatabaseParameters>(XAmzTargetGetRelationalDatabaseParameters);
