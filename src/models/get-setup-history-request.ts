import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSetupHistoryRequest = {
  /** The name of the resource for which you are requesting information. */
  resourceName: string;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetSetupHistory request. If your results are paginated, the response will
   * return a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSetupHistoryRequestSchema: Schema<GetSetupHistoryRequest> = s.object<GetSetupHistoryRequest>(
  {
    resourceName: s.string(),
    pageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
