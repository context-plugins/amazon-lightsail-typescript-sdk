import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCloudFormationStackRecords = {
  Lightsail20161128GetCloudFormationStackRecords: "Lightsail_20161128.GetCloudFormationStackRecords",
} as const;
export type XAmzTargetGetCloudFormationStackRecords =
  | (typeof XAmzTargetGetCloudFormationStackRecords)[keyof typeof XAmzTargetGetCloudFormationStackRecords]
  | (string & {});

export const xAmzTargetGetCloudFormationStackRecordsSchema: EnumSchema<XAmzTargetGetCloudFormationStackRecords> =
  s.enumOf<XAmzTargetGetCloudFormationStackRecords>(XAmzTargetGetCloudFormationStackRecords);
