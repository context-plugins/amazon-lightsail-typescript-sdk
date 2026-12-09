import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the anonymous access to all objects in a bucket. The following options can be
 * specified: public - Sets all objects in the bucket to public (read-only), making them readable by
 * anyone in the world. If the getObject value is set to public, then all objects in the bucket
 * default to public regardless of the allowPublicOverrides value. private - Sets all objects in the
 * bucket to private, making them readable only by you or anyone you give access to. If the
 * getObject value is set to private, and the allowPublicOverrides value is set to true, then all
 * objects in the bucket default to privat
 */
export const GetObject = {
  Public: "public",
  Private: "private",
} as const;
export type GetObject = (typeof GetObject)[keyof typeof GetObject] | (string & {});

export const getObjectSchema: EnumSchema<GetObject> = s.enumOf<GetObject>(GetObject);
