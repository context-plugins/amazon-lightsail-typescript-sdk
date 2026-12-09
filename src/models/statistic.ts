import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The statistic for the metric associated with the alarm. The following statistics are available:
 * Minimum - The lowest value observed during the specified period. Use this value to determine low
 * volumes of activity for your application. Maximum - The highest value observed during the
 * specified period. Use this value to determine high volumes of activity for your application. Sum
 * - All values submitted for the matching metric added together. You can use this statistic to
 * determine the total volume of a metric. Average - The value of Sum / SampleCount during the
 * specified period. By comparing this
 */
export const Statistic = {
  Minimum: "Minimum",
  Maximum: "Maximum",
  Sum: "Sum",
  Average: "Average",
  SampleCount: "SampleCount",
} as const;
export type Statistic = (typeof Statistic)[keyof typeof Statistic] | (string & {});

export const statisticSchema: EnumSchema<Statistic> = s.enumOf<Statistic>(Statistic);
