import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailAlarmsApi = {
  Lightsail20161128DeleteAlarm: "Lightsail_20161128.DeleteAlarm",
} as const;
export type XAmzTargetAmazonLightsailAlarmsApi =
  | (typeof XAmzTargetAmazonLightsailAlarmsApi)[keyof typeof XAmzTargetAmazonLightsailAlarmsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailAlarmsApiSchema: EnumSchema<XAmzTargetAmazonLightsailAlarmsApi> =
  s.enumOf<XAmzTargetAmazonLightsailAlarmsApi>(XAmzTargetAmazonLightsailAlarmsApi);
