import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeySchema, type AccessKey } from "./access-key.js";
import {
  operationAmazonLightsailBucketsApiSchema,
  type OperationAmazonLightsailBucketsApi,
} from "./operation-amazon-lightsail-buckets-api.js";

export type CreateBucketAccessKeyResult = {
  accessKey?: AccessKey;
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request.
   */
  operations?: OperationAmazonLightsailBucketsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBucketAccessKeyResultSchema: Schema<CreateBucketAccessKeyResult> =
  s.object<CreateBucketAccessKeyResult>(
    {
      accessKey: s.optional(s.lazy(() => accessKeySchema)),
      operations: s.optional(s.array(s.lazy(() => operationAmazonLightsailBucketsApiSchema))),
    },
    { additionalProperties: s.json() },
  );
