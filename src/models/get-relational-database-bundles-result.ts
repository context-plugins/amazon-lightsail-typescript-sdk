import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalDatabaseBundleSchema,
  type RelationalDatabaseBundle,
} from "./relational-database-bundle.js";

export type GetRelationalDatabaseBundlesResult = {
  /** An object describing the result of your get relational database bundles request. */
  bundles?: RelationalDatabaseBundle[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetRelationalDatabaseBundles request and specify the next page token using the
   * pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseBundlesResultSchema: Schema<GetRelationalDatabaseBundlesResult> =
  s.object<GetRelationalDatabaseBundlesResult>(
    {
      bundles: s.optional(s.array(s.lazy(() => relationalDatabaseBundleSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
