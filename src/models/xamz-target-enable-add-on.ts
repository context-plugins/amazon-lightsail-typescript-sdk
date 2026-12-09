import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableAddOn = {
  Lightsail20161128EnableAddOn: "Lightsail_20161128.EnableAddOn",
} as const;
export type XAmzTargetEnableAddOn =
  | (typeof XAmzTargetEnableAddOn)[keyof typeof XAmzTargetEnableAddOn]
  | (string & {});

export const xAmzTargetEnableAddOnSchema: EnumSchema<XAmzTargetEnableAddOn> =
  s.enumOf<XAmzTargetEnableAddOn>(XAmzTargetEnableAddOn);
