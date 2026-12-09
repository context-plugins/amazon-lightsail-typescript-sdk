import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceMetricData = {
  Lightsail20161128GetInstanceMetricData: "Lightsail_20161128.GetInstanceMetricData",
} as const;
export type XAmzTargetGetInstanceMetricData =
  | (typeof XAmzTargetGetInstanceMetricData)[keyof typeof XAmzTargetGetInstanceMetricData]
  | (string & {});

export const xAmzTargetGetInstanceMetricDataSchema: EnumSchema<XAmzTargetGetInstanceMetricData> =
  s.enumOf<XAmzTargetGetInstanceMetricData>(XAmzTargetGetInstanceMetricData);
