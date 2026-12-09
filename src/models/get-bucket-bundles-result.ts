import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketBundleSchema, type BucketBundle } from "./bucket-bundle.js";

export type GetBucketBundlesResult = {
  /** An object that describes bucket bundles. */
  bundles?: BucketBundle[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketBundlesResultSchema: Schema<GetBucketBundlesResult> = s.object<GetBucketBundlesResult>(
  {
    bundles: s.optional(s.array(s.lazy(() => bucketBundleSchema))),
  },
  { additionalProperties: s.json() },
);
