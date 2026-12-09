import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAlarm = {
  Lightsail20161128PutAlarm: "Lightsail_20161128.PutAlarm",
} as const;
export type XAmzTargetPutAlarm = (typeof XAmzTargetPutAlarm)[keyof typeof XAmzTargetPutAlarm] | (string & {});

export const xAmzTargetPutAlarmSchema: EnumSchema<XAmzTargetPutAlarm> =
  s.enumOf<XAmzTargetPutAlarm>(XAmzTargetPutAlarm);
