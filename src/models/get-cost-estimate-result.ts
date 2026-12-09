import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceBudgetEstimateSchema, type ResourceBudgetEstimate } from "./resource-budget-estimate.js";

export type GetCostEstimateResult = {
  /** Returns the estimate's forecasted cost or usage. */
  resourcesBudgetEstimate?: ResourceBudgetEstimate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostEstimateResultSchema: Schema<GetCostEstimateResult> = s.object<GetCostEstimateResult>(
  {
    resourcesBudgetEstimate: s.optional(s.array(s.lazy(() => resourceBudgetEstimateSchema))),
  },
  { additionalProperties: s.json() },
);
