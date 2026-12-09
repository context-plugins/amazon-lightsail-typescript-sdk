import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketSchema, type Bucket } from "./bucket.js";
import {
  operationAmazonLightsailBucketsApiSchema,
  type OperationAmazonLightsailBucketsApi,
} from "./operation-amazon-lightsail-buckets-api.js";

export type UpdateBucketResult = {
  bucket?: Bucket;
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request.
   */
  operations?: OperationAmazonLightsailBucketsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBucketResultSchema: Schema<UpdateBucketResult> = s.object<UpdateBucketResult>(
  {
    bucket: s.optional(s.lazy(() => bucketSchema)),
    operations: s.optional(s.array(s.lazy(() => operationAmazonLightsailBucketsApiSchema))),
  },
  { additionalProperties: s.json() },
);
