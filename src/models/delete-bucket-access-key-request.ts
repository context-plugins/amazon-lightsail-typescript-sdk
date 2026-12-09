import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBucketAccessKeyRequest = {
  /** The name of the bucket that the access key belongs to. */
  bucketName: string;
  /**
   * The ID of the access key to delete. Use the GetBucketAccessKeys action to get a list of access
   * key IDs that you can specify.
   */
  accessKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBucketAccessKeyRequestSchema: Schema<DeleteBucketAccessKeyRequest> =
  s.object<DeleteBucketAccessKeyRequest>(
    {
      bucketName: s.string(),
      accessKeyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
