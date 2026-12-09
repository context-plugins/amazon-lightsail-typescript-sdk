import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDistributionLatestCacheResetRequest = {
  /**
   * The name of the distribution for which to return the timestamp of the last cache reset. Use the
   * GetDistributions action to get a list of distribution names that you can specify. When omitted,
   * the response includes the latest cache reset timestamp of all your distributions.
   */
  distributionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionLatestCacheResetRequestSchema: Schema<GetDistributionLatestCacheResetRequest> =
  s.object<GetDistributionLatestCacheResetRequest>(
    {
      distributionName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
