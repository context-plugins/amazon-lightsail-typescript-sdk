import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintSchema, type Blueprint } from "./blueprint.js";

export type GetBlueprintsResult = {
  /** An array of key-value pairs that contains information about the available blueprints. */
  blueprints?: Blueprint[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetBlueprints request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlueprintsResultSchema: Schema<GetBlueprintsResult> = s.object<GetBlueprintsResult>(
  {
    blueprints: s.optional(s.array(s.lazy(() => blueprintSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
