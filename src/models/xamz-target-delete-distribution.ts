import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDistribution = {
  Lightsail20161128DeleteDistribution: "Lightsail_20161128.DeleteDistribution",
} as const;
export type XAmzTargetDeleteDistribution =
  | (typeof XAmzTargetDeleteDistribution)[keyof typeof XAmzTargetDeleteDistribution]
  | (string & {});

export const xAmzTargetDeleteDistributionSchema: EnumSchema<XAmzTargetDeleteDistribution> =
  s.enumOf<XAmzTargetDeleteDistribution>(XAmzTargetDeleteDistribution);
