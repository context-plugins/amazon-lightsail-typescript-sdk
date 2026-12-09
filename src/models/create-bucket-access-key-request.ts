import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBucketAccessKeyRequest = {
  /** The name of the bucket that the new access key will belong to, and grant access to. */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBucketAccessKeyRequestSchema: Schema<CreateBucketAccessKeyRequest> =
  s.object<CreateBucketAccessKeyRequest>(
    {
      bucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
