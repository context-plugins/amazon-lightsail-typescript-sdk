import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationAmazonLightsailBucketsApiSchema,
  type OperationAmazonLightsailBucketsApi,
} from "./operation-amazon-lightsail-buckets-api.js";

export type DeleteBucketAccessKeyResult = {
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request.
   */
  operations?: OperationAmazonLightsailBucketsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBucketAccessKeyResultSchema: Schema<DeleteBucketAccessKeyResult> =
  s.object<DeleteBucketAccessKeyResult>(
    {
      operations: s.optional(s.array(s.lazy(() => operationAmazonLightsailBucketsApiSchema))),
    },
    { additionalProperties: s.json() },
  );
