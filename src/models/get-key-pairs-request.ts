import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetKeyPairsRequest = {
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetKeyPairs request. If your results are paginated, the response will return
   * a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /**
   * A Boolean value that indicates whether to include the default key pair in the response of your
   * request.
   */
  includeDefaultKeyPair?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyPairsRequestSchema: Schema<GetKeyPairsRequest> = s.object<GetKeyPairsRequest>(
  {
    pageToken: s.optional(s.string()),
    includeDefaultKeyPair: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
