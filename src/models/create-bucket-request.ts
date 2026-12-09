import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateBucketRequest = {
  /**
   * The name for the bucket. For more information about bucket names, see Bucket naming rules in
   * Amazon Lightsail in the Amazon Lightsail Developer Guide.
   */
  bucketName: string;
  /**
   * The ID of the bundle to use for the bucket. A bucket bundle specifies the monthly cost, storage
   * space, and data transfer quota for a bucket. Use the GetBucketBundles action to get a list of
   * bundle IDs that you can specify. Use the UpdateBucketBundle action to change the bundle after
   * the bucket is created.
   */
  bundleId: string;
  /**
   * The tag keys and optional values to add to the bucket during creation. Use the TagResource
   * action to tag the bucket after it's created.
   */
  tags?: Tag[];
  /**
   * A Boolean value that indicates whether to enable versioning of objects in the bucket. For more
   * information about versioning, see Enabling and suspending object versioning in a bucket in
   * Amazon Lightsail in the Amazon Lightsail Developer Guide.
   */
  enableObjectVersioning?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBucketRequestSchema: Schema<CreateBucketRequest> = s.object<CreateBucketRequest>(
  {
    bucketName: s.string(),
    bundleId: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    enableObjectVersioning: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
