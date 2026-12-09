import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status. The following values are possible: passed - The check passed. failed - The check
 * failed. initializing - The check is in progress. insufficient-data - There isn't enough data yet
 * to determine the result.
 */
export const StatusInstanceHealthStatusDetail = {
  Passed: "passed",
  Failed: "failed",
  InsufficientData: "insufficient-data",
  Initializing: "initializing",
} as const;
export type StatusInstanceHealthStatusDetail =
  | (typeof StatusInstanceHealthStatusDetail)[keyof typeof StatusInstanceHealthStatusDetail]
  | (string & {});

export const statusInstanceHealthStatusDetailSchema: EnumSchema<StatusInstanceHealthStatusDetail> =
  s.enumOf<StatusInstanceHealthStatusDetail>(StatusInstanceHealthStatusDetail);
