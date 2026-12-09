import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPairSchema, type KeyPair } from "./key-pair.js";

export type GetKeyPairsResult = {
  /** An array of key-value pairs containing information about the key pairs. */
  keyPairs?: KeyPair[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetKeyPairs request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getKeyPairsResultSchema: Schema<GetKeyPairsResult> = s.object<GetKeyPairsResult>(
  {
    keyPairs: s.optional(s.array(s.lazy(() => keyPairSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
