import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBucketAccessKeysRequest = {
  /** The name of the bucket for which to return access keys. */
  bucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketAccessKeysRequestSchema: Schema<GetBucketAccessKeysRequest> =
  s.object<GetBucketAccessKeysRequest>(
    {
      bucketName: s.string(),
    },
    { additionalProperties: s.json() },
  );
