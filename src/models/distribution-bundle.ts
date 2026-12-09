import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DistributionBundle = {
  /** The ID of the bundle. */
  bundleId?: string;
  /** The name of the distribution bundle. */
  name?: string;
  /** The monthly price, in US dollars, of the bundle. */
  price?: number;
  /** The monthly network transfer quota of the bundle. */
  transferPerMonthInGb?: number;
  /**
   * Indicates whether the bundle is active, and can be specified for a new or existing
   * distribution.
   */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionBundleSchema: Schema<DistributionBundle> = s.object<DistributionBundle>(
  {
    bundleId: s.optional(s.string()),
    name: s.optional(s.string()),
    price: s.optional(s.float64()),
    transferPerMonthInGb: s.optional(s.int()),
    isActive: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
