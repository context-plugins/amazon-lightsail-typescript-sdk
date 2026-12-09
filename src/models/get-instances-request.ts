import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstancesRequest = {
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetInstances request. If your results are paginated, the response will
   * return a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /**
   * Specifies whether to include the instance health status checks of each instance in the response
   * of your request. When set to true, the response includes the instanceStatus and systemStatus of
   * each instance. When omitted or set to false, the response doesn't include them.
   */
  includeHealthStatus?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstancesRequestSchema: Schema<GetInstancesRequest> = s.object<GetInstancesRequest>(
  {
    pageToken: s.optional(s.string()),
    includeHealthStatus: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
