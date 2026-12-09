import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalDatabaseBlueprintSchema,
  type RelationalDatabaseBlueprint,
} from "./relational-database-blueprint.js";

export type GetRelationalDatabaseBlueprintsResult = {
  /** An object describing the result of your get relational database blueprints request. */
  blueprints?: RelationalDatabaseBlueprint[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetRelationalDatabaseBlueprints request and specify the next page token using the
   * pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseBlueprintsResultSchema: Schema<GetRelationalDatabaseBlueprintsResult> =
  s.object<GetRelationalDatabaseBlueprintsResult>(
    {
      blueprints: s.optional(s.array(s.lazy(() => relationalDatabaseBlueprintSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
