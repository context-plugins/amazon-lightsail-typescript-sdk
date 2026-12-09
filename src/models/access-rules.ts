import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { getObjectSchema, type GetObject } from "./get-object.js";

export type AccessRules = {
  /**
   * Specifies the anonymous access to all objects in a bucket. The following options can be
   * specified: public - Sets all objects in the bucket to public (read-only), making them readable
   * by anyone in the world. If the getObject value is set to public, then all objects in the bucket
   * default to public regardless of the allowPublicOverrides value. private - Sets all objects in
   * the bucket to private, making them readable only by you or anyone you give access to. If the
   * getObject value is set to private, and the allowPublicOverrides value is set to true, then all
   * objects in the bucket default to privat
   */
  getObject?: GetObject;
  /**
   * A Boolean value that indicates whether the access control list (ACL) permissions that are
   * applied to individual objects override the getObject option that is currently specified. When
   * this is true, you can use the PutObjectAcl Amazon S3 API action to set individual objects to
   * public (read-only) using the public-read ACL, or to private using the private ACL.
   */
  allowPublicOverrides?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessRulesSchema: Schema<AccessRules> = s.object<AccessRules>(
  {
    getObject: s.optional(s.lazy(() => getObjectSchema)),
    allowPublicOverrides: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
