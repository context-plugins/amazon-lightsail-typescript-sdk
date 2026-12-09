import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessRulesSchema, type AccessRules } from "./access-rules.js";
import { bucketAccessLogConfigSchema, type BucketAccessLogConfig } from "./bucket-access-log-config.js";
import { bucketCorsConfigSchema, type BucketCorsConfig } from "./bucket-cors-config.js";

export type UpdateBucketRequest = {
  /** The name of the bucket to update. */
  bucketName: string;
  accessRules?: AccessRules;
  /**
   * Specifies whether to enable or suspend versioning of objects in the bucket. The following
   * options can be specified: Enabled - Enables versioning of objects in the specified bucket.
   * Suspended - Suspends versioning of objects in the specified bucket. Existing object versions
   * are retained.
   */
  versioning?: string;
  /**
   * An array of strings to specify the Amazon Web Services account IDs that can access the bucket.
   * You can give a maximum of 10 Amazon Web Services accounts access to a bucket.
   */
  readonlyAccessAccounts?: string[];
  accessLogConfig?: BucketAccessLogConfig;
  cors?: BucketCorsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBucketRequestSchema: Schema<UpdateBucketRequest> = s.object<UpdateBucketRequest>(
  {
    bucketName: s.string(),
    accessRules: s.optional(s.lazy(() => accessRulesSchema)),
    versioning: s.optional(s.string()),
    readonlyAccessAccounts: s.optional(s.array(s.string())),
    accessLogConfig: s.optional(s.lazy(() => bucketAccessLogConfigSchema)),
    cors: s.optional(s.lazy(() => bucketCorsConfigSchema)),
  },
  { additionalProperties: s.json() },
);
