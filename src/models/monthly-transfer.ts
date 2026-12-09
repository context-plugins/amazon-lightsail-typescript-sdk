import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MonthlyTransfer = {
  /** The amount allocated per month (in GB). */
  gbPerMonthAllocated?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlyTransferSchema: Schema<MonthlyTransfer> = s.object<MonthlyTransfer>(
  {
    gbPerMonthAllocated: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
