import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDistributionBundleRequest = {
  /**
   * The name of the distribution for which to update the bundle. Use the GetDistributions action to
   * get a list of distribution names that you can specify.
   */
  distributionName?: string;
  /**
   * The bundle ID of the new bundle to apply to your distribution. Use the GetDistributionBundles
   * action to get a list of distribution bundle IDs that you can specify.
   */
  bundleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDistributionBundleRequestSchema: Schema<UpdateDistributionBundleRequest> =
  s.object<UpdateDistributionBundleRequest>(
    {
      distributionName: s.optional(s.string()),
      bundleId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
