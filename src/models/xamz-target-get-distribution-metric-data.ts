import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDistributionMetricData = {
  Lightsail20161128GetDistributionMetricData: "Lightsail_20161128.GetDistributionMetricData",
} as const;
export type XAmzTargetGetDistributionMetricData =
  | (typeof XAmzTargetGetDistributionMetricData)[keyof typeof XAmzTargetGetDistributionMetricData]
  | (string & {});

export const xAmzTargetGetDistributionMetricDataSchema: EnumSchema<XAmzTargetGetDistributionMetricData> =
  s.enumOf<XAmzTargetGetDistributionMetricData>(XAmzTargetGetDistributionMetricData);
