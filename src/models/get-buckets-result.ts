import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountLevelBpaSyncSchema, type AccountLevelBpaSync } from "./account-level-bpa-sync.js";
import { bucketSchema, type Bucket } from "./bucket.js";

export type GetBucketsResult = {
  /** An array of objects that describe buckets. */
  buckets?: Bucket[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetBuckets request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  accountLevelBpaSync?: AccountLevelBpaSync;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketsResultSchema: Schema<GetBucketsResult> = s.object<GetBucketsResult>(
  {
    buckets: s.optional(s.array(s.lazy(() => bucketSchema))),
    nextPageToken: s.optional(s.string()),
    accountLevelBpaSync: s.optional(s.lazy(() => accountLevelBpaSyncSchema)),
  },
  { additionalProperties: s.json() },
);
