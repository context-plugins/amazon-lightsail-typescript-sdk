import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAlarms = {
  Lightsail20161128GetAlarms: "Lightsail_20161128.GetAlarms",
} as const;
export type XAmzTargetGetAlarms =
  | (typeof XAmzTargetGetAlarms)[keyof typeof XAmzTargetGetAlarms]
  | (string & {});

export const xAmzTargetGetAlarmsSchema: EnumSchema<XAmzTargetGetAlarms> =
  s.enumOf<XAmzTargetGetAlarms>(XAmzTargetGetAlarms);
