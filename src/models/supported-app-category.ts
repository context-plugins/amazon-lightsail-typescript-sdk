import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedAppCategory = {
  LfR: "LfR",
} as const;
export type SupportedAppCategory =
  | (typeof SupportedAppCategory)[keyof typeof SupportedAppCategory]
  | (string & {});

export const supportedAppCategorySchema: EnumSchema<SupportedAppCategory> =
  s.enumOf<SupportedAppCategory>(SupportedAppCategory);
