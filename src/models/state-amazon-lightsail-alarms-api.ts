import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the alarm. An alarm has the following possible states: ALARM - The metric is
 * outside of the defined threshold. INSUFFICIENT_DATA - The alarm has just started, the metric is
 * not available, or not enough data is available for the metric to determine the alarm state. OK -
 * The metric is within the defined threshold.
 */
export const StateAmazonLightsailAlarmsApi = {
  Ok: "OK",
  Alarm: "ALARM",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type StateAmazonLightsailAlarmsApi =
  | (typeof StateAmazonLightsailAlarmsApi)[keyof typeof StateAmazonLightsailAlarmsApi]
  | (string & {});

export const stateAmazonLightsailAlarmsApiSchema: EnumSchema<StateAmazonLightsailAlarmsApi> =
  s.enumOf<StateAmazonLightsailAlarmsApi>(StateAmazonLightsailAlarmsApi);
