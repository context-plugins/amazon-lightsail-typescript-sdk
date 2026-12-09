import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lightsailDistributionSchema, type LightsailDistribution } from "./lightsail-distribution.js";

export type GetDistributionsResult = {
  /** An array of objects that describe your distributions. */
  distributions?: LightsailDistribution[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetDistributions request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionsResultSchema: Schema<GetDistributionsResult> = s.object<GetDistributionsResult>(
  {
    distributions: s.optional(s.array(s.lazy(() => lightsailDistributionSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
