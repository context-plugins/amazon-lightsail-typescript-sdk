import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketAccessLogConfig = {
  /** A Boolean value that indicates whether bucket access logging is enabled for the bucket. */
  enabled: boolean;
  /**
   * The name of the bucket where the access logs are saved. The destination can be a Lightsail
   * bucket in the same account, and in the same Amazon Web Services Region as the source bucket.
   * This parameter is required when enabling the access log for a bucket, and should be omitted
   * when disabling the access log.
   */
  destination?: string;
  /**
   * The optional object prefix for the bucket access log. The prefix is an optional addition to the
   * object key that organizes your access log files in the destination bucket. For example, if you
   * specify a logs/ prefix, then each log object will begin with the logs/ prefix in its key (for
   * example, logs/2021-11-01-21-32-16-E568B2907131C0C0). This parameter can be optionally specified
   * when enabling the access log for a bucket, and should be omitted when disabling the access log.
   */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketAccessLogConfigSchema: Schema<BucketAccessLogConfig> = s.object<BucketAccessLogConfig>(
  {
    enabled: s.boolean(),
    destination: s.optional(s.string()),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
