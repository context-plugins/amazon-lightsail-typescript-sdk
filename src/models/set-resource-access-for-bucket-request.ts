import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessSchema, type Access } from "./access.js";

export type SetResourceAccessForBucketRequest = {
  /**
   * The name of the Lightsail instance for which to set bucket access. The instance must be in a
   * running or stopped state.
   */
  resourceName: string;
  /** The name of the bucket for which to set access to another Lightsail resource. */
  bucketName: string;
  /**
   * The access setting. The following access settings are available: allow - Allows access to the
   * bucket and its objects. deny - Denies access to the bucket and its objects. Use this setting to
   * remove access for a resource previously set to allow.
   */
  access: Access;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setResourceAccessForBucketRequestSchema: Schema<SetResourceAccessForBucketRequest> =
  s.object<SetResourceAccessForBucketRequest>(
    {
      resourceName: s.string(),
      bucketName: s.string(),
      access: accessSchema,
    },
    { additionalProperties: s.json() },
  );
