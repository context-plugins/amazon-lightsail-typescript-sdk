import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appCategoryGetBlueprintsRequestSchema,
  type AppCategoryGetBlueprintsRequest,
} from "./app-category-get-blueprints-request.js";

export type GetBlueprintsRequest = {
  /**
   * A Boolean value that indicates whether to include inactive (unavailable) blueprints in the
   * response of your request.
   */
  includeInactive?: boolean;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetBlueprints request. If your results are paginated, the response will
   * return a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /**
   * Returns a list of blueprints that are specific to Lightsail for Research. You must use this
   * parameter to view Lightsail for Research blueprints.
   */
  appCategory?: AppCategoryGetBlueprintsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlueprintsRequestSchema: Schema<GetBlueprintsRequest> = s.object<GetBlueprintsRequest>(
  {
    includeInactive: s.optional(s.boolean()),
    pageToken: s.optional(s.string()),
    appCategory: s.optional(s.lazy(() => appCategoryGetBlueprintsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
