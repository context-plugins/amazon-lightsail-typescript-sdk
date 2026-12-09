import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBucketsRequest = {
  /**
   * The name of the bucket for which to return information. When omitted, the response includes all
   * of your buckets in the Amazon Web Services Region where the request is made.
   */
  bucketName?: string;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetBuckets request. If your results are paginated, the response will return
   * a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /**
   * A Boolean value that indicates whether to include Lightsail instances that were given access to
   * the bucket using the SetResourceAccessForBucket action.
   */
  includeConnectedResources?: boolean;
  /**
   * A Boolean value that indicates whether to include Lightsail bucket CORS configuration in the
   * response. For more information, see Configuring cross-origin resource sharing (CORS). This
   * parameter is only supported when getting a single bucket with bucketName specified. The default
   * value for this parameter is False.
   */
  includeCors?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketsRequestSchema: Schema<GetBucketsRequest> = s.object<GetBucketsRequest>(
  {
    bucketName: s.optional(s.string()),
    pageToken: s.optional(s.string()),
    includeConnectedResources: s.optional(s.boolean()),
    includeCors: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
