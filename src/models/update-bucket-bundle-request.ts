import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateBucketBundleRequest = {
  /** The name of the bucket for which to update the bundle. */
  bucketName: string;
  /**
   * The ID of the new bundle to apply to the bucket. Use the GetBucketBundles action to get a list
   * of bundle IDs that you can specify.
   */
  bundleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBucketBundleRequestSchema: Schema<UpdateBucketBundleRequest> =
  s.object<UpdateBucketBundleRequest>(
    {
      bucketName: s.string(),
      bundleId: s.string(),
    },
    { additionalProperties: s.json() },
  );
