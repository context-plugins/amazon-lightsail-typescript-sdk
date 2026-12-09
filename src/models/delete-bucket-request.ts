import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBucketRequest = {
  /**
   * The name of the bucket to delete. Use the GetBuckets action to get a list of bucket names that
   * you can specify.
   */
  bucketName: string;
  /**
   * A Boolean value that indicates whether to force delete the bucket. You must force delete the
   * bucket if it has one of the following conditions: The bucket is the origin of a distribution.
   * The bucket has instances that were granted access to it using the SetResourceAccessForBucket
   * action. The bucket has objects. The bucket has access keys. Force deleting a bucket might
   * impact other resources that rely on the bucket, such as instances, distributions, or software
   * that use the issued access keys.
   */
  forceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBucketRequestSchema: Schema<DeleteBucketRequest> = s.object<DeleteBucketRequest>(
  {
    bucketName: s.string(),
    forceDelete: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
