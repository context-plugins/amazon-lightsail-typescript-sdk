import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDistributions = {
  Lightsail20161128GetDistributions: "Lightsail_20161128.GetDistributions",
} as const;
export type XAmzTargetGetDistributions =
  | (typeof XAmzTargetGetDistributions)[keyof typeof XAmzTargetGetDistributions]
  | (string & {});

export const xAmzTargetGetDistributionsSchema: EnumSchema<XAmzTargetGetDistributions> =
  s.enumOf<XAmzTargetGetDistributions>(XAmzTargetGetDistributions);
