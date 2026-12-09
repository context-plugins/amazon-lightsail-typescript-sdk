import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type UpdateDistributionBundleResult = {
  operation?: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDistributionBundleResultSchema: Schema<UpdateDistributionBundleResult> =
  s.object<UpdateDistributionBundleResult>(
    {
      operation: s.optional(s.lazy(() => operationSchema)),
    },
    { additionalProperties: s.json() },
  );
