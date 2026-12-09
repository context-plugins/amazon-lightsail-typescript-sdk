import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";

export type GetDomainsResult = {
  /**
   * An array of key-value pairs containing information about each of the domain entries in the
   * user's account.
   */
  domains?: Domain[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetDomains request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainsResultSchema: Schema<GetDomainsResult> = s.object<GetDomainsResult>(
  {
    domains: s.optional(s.array(s.lazy(() => domainSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
