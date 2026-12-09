import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailRelationalDatabasesApi = {
  Lightsail20161128CreateRelationalDatabase: "Lightsail_20161128.CreateRelationalDatabase",
} as const;
export type XAmzTargetAmazonLightsailRelationalDatabasesApi =
  | (typeof XAmzTargetAmazonLightsailRelationalDatabasesApi)[keyof typeof XAmzTargetAmazonLightsailRelationalDatabasesApi]
  | (string & {});

export const xAmzTargetAmazonLightsailRelationalDatabasesApiSchema: EnumSchema<XAmzTargetAmazonLightsailRelationalDatabasesApi> =
  s.enumOf<XAmzTargetAmazonLightsailRelationalDatabasesApi>(XAmzTargetAmazonLightsailRelationalDatabasesApi);
