import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalDatabaseParameterSchema,
  type RelationalDatabaseParameter,
} from "./relational-database-parameter.js";

export type GetRelationalDatabaseParametersResult = {
  /** An object describing the result of your get relational database parameters request. */
  parameters?: RelationalDatabaseParameter[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetRelationalDatabaseParameters request and specify the next page token using the
   * pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseParametersResultSchema: Schema<GetRelationalDatabaseParametersResult> =
  s.object<GetRelationalDatabaseParametersResult>(
    {
      parameters: s.optional(s.array(s.lazy(() => relationalDatabaseParameterSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
