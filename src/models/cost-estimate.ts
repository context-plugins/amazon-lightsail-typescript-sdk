import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { estimateByTimeSchema, type EstimateByTime } from "./estimate-by-time.js";

export type CostEstimate = {
  /**
   * The types of usage that are included in the estimate, such as costs, usage, or data transfer.
   */
  usageType?: string;
  /** The cost estimate result that's associated with a time period. */
  resultsByTime?: EstimateByTime[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costEstimateSchema: Schema<CostEstimate> = s.object<CostEstimate>(
  {
    usageType: s.optional(s.string()),
    resultsByTime: s.optional(s.array(s.lazy(() => estimateByTimeSchema))),
  },
  { additionalProperties: s.json() },
);
