import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRelationalDatabaseParameters = {
  Lightsail20161128UpdateRelationalDatabaseParameters:
    "Lightsail_20161128.UpdateRelationalDatabaseParameters",
} as const;
export type XAmzTargetUpdateRelationalDatabaseParameters =
  | (typeof XAmzTargetUpdateRelationalDatabaseParameters)[keyof typeof XAmzTargetUpdateRelationalDatabaseParameters]
  | (string & {});

export const xAmzTargetUpdateRelationalDatabaseParametersSchema: EnumSchema<XAmzTargetUpdateRelationalDatabaseParameters> =
  s.enumOf<XAmzTargetUpdateRelationalDatabaseParameters>(XAmzTargetUpdateRelationalDatabaseParameters);
