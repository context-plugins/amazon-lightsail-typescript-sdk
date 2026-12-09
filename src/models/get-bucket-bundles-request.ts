import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBucketBundlesRequest = {
  /**
   * A Boolean value that indicates whether to include inactive (unavailable) bundles in the
   * response of your request.
   */
  includeInactive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketBundlesRequestSchema: Schema<GetBucketBundlesRequest> =
  s.object<GetBucketBundlesRequest>(
    {
      includeInactive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
