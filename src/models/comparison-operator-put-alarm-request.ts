import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The arithmetic operation to use when comparing the specified statistic to the threshold. The
 * specified statistic value is used as the first operand.
 */
export const ComparisonOperatorPutAlarmRequest = {
  GreaterThanOrEqualToThreshold: "GreaterThanOrEqualToThreshold",
  GreaterThanThreshold: "GreaterThanThreshold",
  LessThanThreshold: "LessThanThreshold",
  LessThanOrEqualToThreshold: "LessThanOrEqualToThreshold",
} as const;
export type ComparisonOperatorPutAlarmRequest =
  | (typeof ComparisonOperatorPutAlarmRequest)[keyof typeof ComparisonOperatorPutAlarmRequest]
  | (string & {});

export const comparisonOperatorPutAlarmRequestSchema: EnumSchema<ComparisonOperatorPutAlarmRequest> =
  s.enumOf<ComparisonOperatorPutAlarmRequest>(ComparisonOperatorPutAlarmRequest);
