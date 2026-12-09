import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseBundlesRequest = {
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetRelationalDatabaseBundles request. If your results are paginated, the
   * response will return a next page token that you can specify as the page token in a subsequent
   * request.
   */
  pageToken?: string;
  /**
   * A Boolean value that indicates whether to include inactive (unavailable) bundles in the
   * response of your request.
   */
  includeInactive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseBundlesRequestSchema: Schema<GetRelationalDatabaseBundlesRequest> =
  s.object<GetRelationalDatabaseBundlesRequest>(
    {
      pageToken: s.optional(s.string()),
      includeInactive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
