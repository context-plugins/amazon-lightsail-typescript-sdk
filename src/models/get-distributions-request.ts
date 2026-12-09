import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDistributionsRequest = {
  /**
   * The name of the distribution for which to return information. When omitted, the response
   * includes all of your distributions in the Amazon Web Services Region where the request is made.
   */
  distributionName?: string;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetDistributions request. If your results are paginated, the response will
   * return a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionsRequestSchema: Schema<GetDistributionsRequest> =
  s.object<GetDistributionsRequest>(
    {
      distributionName: s.optional(s.string()),
      pageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
