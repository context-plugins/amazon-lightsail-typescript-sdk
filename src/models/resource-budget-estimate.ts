import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costEstimateSchema, type CostEstimate } from "./cost-estimate.js";
import {
  resourceTypeAmazonLightsailCostEstimateApiSchema,
  type ResourceTypeAmazonLightsailCostEstimateApi,
} from "./resource-type-amazon-lightsail-cost-estimate-api.js";

export type ResourceBudgetEstimate = {
  /** The resource name. */
  resourceName?: string;
  /** The type of resource the budget will track. */
  resourceType?: ResourceTypeAmazonLightsailCostEstimateApi;
  /** The cost estimate for the specified budget. */
  costEstimates?: CostEstimate[];
  /** The estimate start time. */
  startTime?: Date;
  /** The estimate end time. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceBudgetEstimateSchema: Schema<ResourceBudgetEstimate> = s.object<ResourceBudgetEstimate>(
  {
    resourceName: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonLightsailCostEstimateApiSchema)),
    costEstimates: s.optional(s.array(s.lazy(() => costEstimateSchema))),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
