import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseBundles = {
  Lightsail20161128GetRelationalDatabaseBundles: "Lightsail_20161128.GetRelationalDatabaseBundles",
} as const;
export type XAmzTargetGetRelationalDatabaseBundles =
  | (typeof XAmzTargetGetRelationalDatabaseBundles)[keyof typeof XAmzTargetGetRelationalDatabaseBundles]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseBundlesSchema: EnumSchema<XAmzTargetGetRelationalDatabaseBundles> =
  s.enumOf<XAmzTargetGetRelationalDatabaseBundles>(XAmzTargetGetRelationalDatabaseBundles);
