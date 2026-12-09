import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetDistributionCacheRequest = {
  /**
   * The name of the distribution for which to reset cache. Use the GetDistributions action to get a
   * list of distribution names that you can specify.
   */
  distributionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetDistributionCacheRequestSchema: Schema<ResetDistributionCacheRequest> =
  s.object<ResetDistributionCacheRequest>(
    {
      distributionName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
