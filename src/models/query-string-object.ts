import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStringObject = {
  /** Indicates whether the distribution forwards and caches based on query strings. */
  option?: boolean;
  /**
   * The specific query strings that the distribution forwards to the origin. Your distribution will
   * cache content based on the specified query strings. If the option parameter is true, then your
   * distribution forwards all query strings, regardless of what you specify using the
   * queryStringsAllowList parameter.
   */
  queryStringsAllowList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStringObjectSchema: Schema<QueryStringObject> = s.object<QueryStringObject>(
  {
    option: s.optional(s.boolean()),
    queryStringsAllowList: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
