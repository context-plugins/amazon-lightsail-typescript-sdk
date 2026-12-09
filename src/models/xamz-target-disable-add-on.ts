import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableAddOn = {
  Lightsail20161128DisableAddOn: "Lightsail_20161128.DisableAddOn",
} as const;
export type XAmzTargetDisableAddOn =
  | (typeof XAmzTargetDisableAddOn)[keyof typeof XAmzTargetDisableAddOn]
  | (string & {});

export const xAmzTargetDisableAddOnSchema: EnumSchema<XAmzTargetDisableAddOn> =
  s.enumOf<XAmzTargetDisableAddOn>(XAmzTargetDisableAddOn);
