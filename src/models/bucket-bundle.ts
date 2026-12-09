import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketBundle = {
  /** The ID of the bundle. */
  bundleId?: string;
  /** The name of the bundle. */
  name?: string;
  /** The monthly price of the bundle, in US dollars. */
  price?: number;
  /** The storage size of the bundle, in GB. */
  storagePerMonthInGb?: number;
  /** The monthly network transfer quota of the bundle. */
  transferPerMonthInGb?: number;
  /** Indicates whether the bundle is active. Use for a new or existing bucket. */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketBundleSchema: Schema<BucketBundle> = s.object<BucketBundle>(
  {
    bundleId: s.optional(s.string()),
    name: s.optional(s.string()),
    price: s.optional(s.float64()),
    storagePerMonthInGb: s.optional(s.int()),
    transferPerMonthInGb: s.optional(s.int()),
    isActive: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
