import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The headers that you want your distribution to forward to your origin and base caching on. You
 * can configure your distribution to do one of the following: all - Forward all headers to your
 * origin. none - Forward only the default headers. allow-list - Forward only the headers you
 * specify using the headersAllowList parameter.
 */
export const OptionHeaderObject = {
  None: "none",
  AllowList: "allow-list",
  All: "all",
} as const;
export type OptionHeaderObject = (typeof OptionHeaderObject)[keyof typeof OptionHeaderObject] | (string & {});

export const optionHeaderObjectSchema: EnumSchema<OptionHeaderObject> =
  s.enumOf<OptionHeaderObject>(OptionHeaderObject);
