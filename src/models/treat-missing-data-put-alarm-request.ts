import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets how this alarm will handle missing data points. An alarm can treat missing data in the
 * following ways: breaching - Assume the missing data is not within the threshold. Missing data
 * counts towards the number of times the metric is not within the threshold. notBreaching - Assume
 * the missing data is within the threshold. Missing data does not count towards the number of times
 * the metric is not within the threshold. ignore - Ignore the missing data. Maintains the current
 * alarm state. missing - Missing data is treated as missing. If treatMissingData is not specified,
 * the default behavior of mi
 */
export const TreatMissingDataPutAlarmRequest = {
  Breaching: "breaching",
  NotBreaching: "notBreaching",
  Ignore: "ignore",
  Missing: "missing",
} as const;
export type TreatMissingDataPutAlarmRequest =
  | (typeof TreatMissingDataPutAlarmRequest)[keyof typeof TreatMissingDataPutAlarmRequest]
  | (string & {});

export const treatMissingDataPutAlarmRequestSchema: EnumSchema<TreatMissingDataPutAlarmRequest> =
  s.enumOf<TreatMissingDataPutAlarmRequest>(TreatMissingDataPutAlarmRequest);
