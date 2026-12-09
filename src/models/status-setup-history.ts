import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the request. */
export const StatusSetupHistory = {
  Succeeded: "succeeded",
  Failed: "failed",
  InProgress: "inProgress",
} as const;
export type StatusSetupHistory = (typeof StatusSetupHistory)[keyof typeof StatusSetupHistory] | (string & {});

export const statusSetupHistorySchema: EnumSchema<StatusSetupHistory> =
  s.enumOf<StatusSetupHistory>(StatusSetupHistory);
