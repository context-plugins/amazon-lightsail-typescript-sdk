import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestAlarm = {
  Lightsail20161128TestAlarm: "Lightsail_20161128.TestAlarm",
} as const;
export type XAmzTargetTestAlarm =
  | (typeof XAmzTargetTestAlarm)[keyof typeof XAmzTargetTestAlarm]
  | (string & {});

export const xAmzTargetTestAlarmSchema: EnumSchema<XAmzTargetTestAlarm> =
  s.enumOf<XAmzTargetTestAlarm>(XAmzTargetTestAlarm);
