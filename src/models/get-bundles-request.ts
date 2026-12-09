import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appCategoryAmazonLightsailBundlesApiSchema,
  type AppCategoryAmazonLightsailBundlesApi,
} from "./app-category-amazon-lightsail-bundles-api.js";

export type GetBundlesRequest = {
  /**
   * A Boolean value that indicates whether to include inactive (unavailable) bundles in the
   * response of your request.
   */
  includeInactive?: boolean;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetBundles request. If your results are paginated, the response will return
   * a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /**
   * Returns a list of bundles that are specific to Lightsail for Research. You must use this
   * parameter to view Lightsail for Research bundles.
   */
  appCategory?: AppCategoryAmazonLightsailBundlesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBundlesRequestSchema: Schema<GetBundlesRequest> = s.object<GetBundlesRequest>(
  {
    includeInactive: s.optional(s.boolean()),
    pageToken: s.optional(s.string()),
    appCategory: s.optional(s.lazy(() => appCategoryAmazonLightsailBundlesApiSchema)),
  },
  { additionalProperties: s.json() },
);
