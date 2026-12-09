import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationalDatabaseBundle = {
  /** The ID for the database bundle. */
  bundleId?: string;
  /** The name for the database bundle. */
  name?: string;
  /** The cost of the database bundle in US currency. */
  price?: number;
  /** The amount of RAM in GB (for example, 2.0) for the database bundle. */
  ramSizeInGb?: number;
  /** The size of the disk for the database bundle. */
  diskSizeInGb?: number;
  /** The data transfer rate per month in GB for the database bundle. */
  transferPerMonthInGb?: number;
  /** The number of virtual CPUs (vCPUs) for the database bundle. */
  cpuCount?: number;
  /** A Boolean value indicating whether the database bundle is encrypted. */
  isEncrypted?: boolean;
  /** A Boolean value indicating whether the database bundle is active. */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseBundleSchema: Schema<RelationalDatabaseBundle> =
  s.object<RelationalDatabaseBundle>(
    {
      bundleId: s.optional(s.string()),
      name: s.optional(s.string()),
      price: s.optional(s.float64()),
      ramSizeInGb: s.optional(s.float64()),
      diskSizeInGb: s.optional(s.int()),
      transferPerMonthInGb: s.optional(s.int()),
      cpuCount: s.optional(s.int()),
      isEncrypted: s.optional(s.boolean()),
      isActive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
