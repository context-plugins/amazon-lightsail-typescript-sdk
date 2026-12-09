import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lightsailDistributionSchema, type LightsailDistribution } from "./lightsail-distribution.js";
import { operationSchema, type Operation } from "./operation.js";

export type CreateDistributionResult = {
  distribution?: LightsailDistribution;
  operation?: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDistributionResultSchema: Schema<CreateDistributionResult> =
  s.object<CreateDistributionResult>(
    {
      distribution: s.optional(s.lazy(() => lightsailDistributionSchema)),
      operation: s.optional(s.lazy(() => operationSchema)),
    },
    { additionalProperties: s.json() },
  );
