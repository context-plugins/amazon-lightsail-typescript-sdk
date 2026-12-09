import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { headersAllowListSchema, type HeadersAllowList } from "./headers-allow-list.js";
import { optionHeaderObjectSchema, type OptionHeaderObject } from "./option-header-object.js";

export type HeaderObject = {
  /**
   * The headers that you want your distribution to forward to your origin and base caching on. You
   * can configure your distribution to do one of the following: all - Forward all headers to your
   * origin. none - Forward only the default headers. allow-list - Forward only the headers you
   * specify using the headersAllowList parameter.
   */
  option?: OptionHeaderObject;
  /** The specific headers to forward to your distribution's origin. */
  headersAllowList?: HeadersAllowList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const headerObjectSchema: Schema<HeaderObject> = s.object<HeaderObject>(
  {
    option: s.optional(s.lazy(() => optionHeaderObjectSchema)),
    headersAllowList: s.optional(s.array(s.lazy(() => headersAllowListSchema))),
  },
  { additionalProperties: s.json() },
);
