import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how the alarm handles missing data points. An alarm can treat missing data in the
 * following ways: breaching - Assume the missing data is not within the threshold. Missing data
 * counts towards the number of times the metric is not within the threshold. notBreaching - Assume
 * the missing data is within the threshold. Missing data does not count towards the number of times
 * the metric is not within the threshold. ignore - Ignore the missing data. Maintains the current
 * alarm state. missing - Missing data is treated as missing.
 */
export const TreatMissingData = {
  Breaching: "breaching",
  NotBreaching: "notBreaching",
  Ignore: "ignore",
  Missing: "missing",
} as const;
export type TreatMissingData = (typeof TreatMissingData)[keyof typeof TreatMissingData] | (string & {});

export const treatMissingDataSchema: EnumSchema<TreatMissingData> =
  s.enumOf<TreatMissingData>(TreatMissingData);
