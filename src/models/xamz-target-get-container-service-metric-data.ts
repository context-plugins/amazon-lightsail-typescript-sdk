import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerServiceMetricData = {
  Lightsail20161128GetContainerServiceMetricData: "Lightsail_20161128.GetContainerServiceMetricData",
} as const;
export type XAmzTargetGetContainerServiceMetricData =
  | (typeof XAmzTargetGetContainerServiceMetricData)[keyof typeof XAmzTargetGetContainerServiceMetricData]
  | (string & {});

export const xAmzTargetGetContainerServiceMetricDataSchema: EnumSchema<XAmzTargetGetContainerServiceMetricData> =
  s.enumOf<XAmzTargetGetContainerServiceMetricData>(XAmzTargetGetContainerServiceMetricData);
