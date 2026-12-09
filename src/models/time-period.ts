import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimePeriod = {
  /**
   * The beginning of the time period. The start date is inclusive. For example, if start is
   * 2017-01-01, Lightsail for Research retrieves cost and usage data starting at 2017-01-01 up to
   * the end date. The start date must be equal to or no later than the current date to avoid a
   * validation error.
   */
  start?: Date;
  /**
   * The end of the time period. The end date is exclusive. For example, if end is 2017-05-01,
   * Lightsail for Research retrieves cost and usage data from the start date up to, but not
   * including, 2017-05-01.
   */
  end?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timePeriodSchema: Schema<TimePeriod> = s.object<TimePeriod>(
  {
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
