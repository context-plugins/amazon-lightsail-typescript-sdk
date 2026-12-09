import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { optionSchema, type Option } from "./option.js";

export type CookieObject = {
  /**
   * Specifies which cookies to forward to the distribution's origin for a cache behavior: all,
   * none, or allow-list to forward only the cookies specified in the cookiesAllowList parameter.
   */
  option?: Option;
  /** The specific cookies to forward to your distribution's origin. */
  cookiesAllowList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cookieObjectSchema: Schema<CookieObject> = s.object<CookieObject>(
  {
    option: s.optional(s.lazy(() => optionSchema)),
    cookiesAllowList: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
