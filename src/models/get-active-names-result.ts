import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetActiveNamesResult = {
  /** The list of active names returned by the get active names request. */
  activeNames?: string[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetActiveNames request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getActiveNamesResultSchema: Schema<GetActiveNamesResult> = s.object<GetActiveNamesResult>(
  {
    activeNames: s.optional(s.array(s.string())),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
