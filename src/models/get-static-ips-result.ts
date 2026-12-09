import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staticIpSchema, type StaticIp } from "./static-ip.js";

export type GetStaticIpsResult = {
  /** An array of key-value pairs containing information about your get static IPs request. */
  staticIps?: StaticIp[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetStaticIps request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStaticIpsResultSchema: Schema<GetStaticIpsResult> = s.object<GetStaticIpsResult>(
  {
    staticIps: s.optional(s.array(s.lazy(() => staticIpSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
