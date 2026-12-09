import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { setupHistorySchema, type SetupHistory } from "./setup-history.js";

export type GetSetupHistoryResult = {
  /** The historical information that's returned. */
  setupHistory?: SetupHistory[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetSetupHistory request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSetupHistoryResultSchema: Schema<GetSetupHistoryResult> = s.object<GetSetupHistoryResult>(
  {
    setupHistory: s.optional(s.array(s.lazy(() => setupHistorySchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
