import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies which cookies to forward to the distribution's origin for a cache behavior: all, none,
 * or allow-list to forward only the cookies specified in the cookiesAllowList parameter.
 */
export const Option = {
  None: "none",
  AllowList: "allow-list",
  All: "all",
} as const;
export type Option = (typeof Option)[keyof typeof Option] | (string & {});

export const optionSchema: EnumSchema<Option> = s.enumOf<Option>(Option);
