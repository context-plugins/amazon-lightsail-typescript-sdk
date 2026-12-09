import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The alarm state to test. An alarm has the following possible states that can be tested: ALARM -
 * The metric is outside of the defined threshold. INSUFFICIENT_DATA - The alarm has just started,
 * the metric is not available, or not enough data is available for the metric to determine the
 * alarm state. OK - The metric is within the defined threshold.
 */
export const StateTestAlarmRequest = {
  Ok: "OK",
  Alarm: "ALARM",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type StateTestAlarmRequest =
  | (typeof StateTestAlarmRequest)[keyof typeof StateTestAlarmRequest]
  | (string & {});

export const stateTestAlarmRequestSchema: EnumSchema<StateTestAlarmRequest> =
  s.enumOf<StateTestAlarmRequest>(StateTestAlarmRequest);
