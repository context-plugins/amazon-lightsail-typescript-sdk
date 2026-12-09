import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseMetricData = {
  Lightsail20161128GetRelationalDatabaseMetricData: "Lightsail_20161128.GetRelationalDatabaseMetricData",
} as const;
export type XAmzTargetGetRelationalDatabaseMetricData =
  | (typeof XAmzTargetGetRelationalDatabaseMetricData)[keyof typeof XAmzTargetGetRelationalDatabaseMetricData]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseMetricDataSchema: EnumSchema<XAmzTargetGetRelationalDatabaseMetricData> =
  s.enumOf<XAmzTargetGetRelationalDatabaseMetricData>(XAmzTargetGetRelationalDatabaseMetricData);
