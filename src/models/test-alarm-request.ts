import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateTestAlarmRequestSchema, type StateTestAlarmRequest } from "./state-test-alarm-request.js";

export type TestAlarmRequest = {
  /** The name of the alarm to test. */
  alarmName: string;
  /**
   * The alarm state to test. An alarm has the following possible states that can be tested: ALARM -
   * The metric is outside of the defined threshold. INSUFFICIENT_DATA - The alarm has just started,
   * the metric is not available, or not enough data is available for the metric to determine the
   * alarm state. OK - The metric is within the defined threshold.
   */
  state: StateTestAlarmRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testAlarmRequestSchema: Schema<TestAlarmRequest> = s.object<TestAlarmRequest>(
  {
    alarmName: s.string(),
    state: stateTestAlarmRequestSchema,
  },
  { additionalProperties: s.json() },
);
