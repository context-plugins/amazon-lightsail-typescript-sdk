import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessRulesSchema, type AccessRules } from "./access-rules.js";
import { bucketAccessLogConfigSchema, type BucketAccessLogConfig } from "./bucket-access-log-config.js";
import { bucketCorsConfigSchema, type BucketCorsConfig } from "./bucket-cors-config.js";
import { bucketStateSchema, type BucketState } from "./bucket-state.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceReceivingAccessSchema, type ResourceReceivingAccess } from "./resource-receiving-access.js";
import { tagSchema, type Tag } from "./tag.js";

export type Bucket = {
  /** The Lightsail resource type of the bucket. */
  resourceType?: string;
  accessRules?: AccessRules;
  /** The Amazon Resource Name (ARN) of the bucket. */
  arn?: string;
  /**
   * The ID of the bundle currently applied to the bucket. A bucket bundle specifies the monthly
   * cost, storage space, and data transfer quota for a bucket. Use the UpdateBucketBundle action to
   * change the bundle of a bucket.
   */
  bundleId?: string;
  /** The timestamp when the distribution was created. */
  createdAt?: Date;
  /** The URL of the bucket. */
  url?: string;
  location?: ResourceLocation;
  /** The name of the bucket. */
  name?: string;
  /**
   * The support code for a bucket. Include this code in your email to support when you have
   * questions about a Lightsail bucket. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /**
   * The tag keys and optional values for the bucket. For more information, see Tags in Amazon
   * Lightsail in the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /**
   * Indicates whether object versioning is enabled for the bucket. The following options can be
   * configured: Enabled - Object versioning is enabled. Suspended - Object versioning was
   * previously enabled but is currently suspended. Existing object versions are retained.
   * NeverEnabled - Object versioning has never been enabled.
   */
  objectVersioning?: string;
  /**
   * Indicates whether the bundle that is currently applied to a bucket can be changed to another
   * bundle. You can update a bucket's bundle only one time within a monthly Amazon Web Services
   * billing cycle. Use the UpdateBucketBundle action to change a bucket's bundle.
   */
  ableToUpdateBundle?: boolean;
  /**
   * An array of strings that specify the Amazon Web Services account IDs that have read-only access
   * to the bucket.
   */
  readonlyAccessAccounts?: string[];
  /**
   * An array of objects that describe Lightsail instances that have access to the bucket. Use the
   * SetResourceAccessForBucket action to update the instances that have access to a bucket.
   */
  resourcesReceivingAccess?: ResourceReceivingAccess[];
  state?: BucketState;
  accessLogConfig?: BucketAccessLogConfig;
  cors?: BucketCorsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketSchema: Schema<Bucket> = s.object<Bucket>(
  {
    resourceType: s.optional(s.string()),
    accessRules: s.optional(s.lazy(() => accessRulesSchema)),
    arn: s.optional(s.string()),
    bundleId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    url: s.optional(s.string()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    name: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    objectVersioning: s.optional(s.string()),
    ableToUpdateBundle: s.optional(s.boolean()),
    readonlyAccessAccounts: s.optional(s.array(s.string())),
    resourcesReceivingAccess: s.optional(s.array(s.lazy(() => resourceReceivingAccessSchema))),
    state: s.optional(s.lazy(() => bucketStateSchema)),
    accessLogConfig: s.optional(s.lazy(() => bucketAccessLogConfigSchema)),
    cors: s.optional(s.lazy(() => bucketCorsConfigSchema)),
  },
  { additionalProperties: s.json() },
);
