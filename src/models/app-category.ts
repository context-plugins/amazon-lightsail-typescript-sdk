import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Virtual computer blueprints that are supported by Lightsail for Research. This parameter only
 * applies to Lightsail for Research resources.
 */
export const AppCategory = {
  LfR: "LfR",
} as const;
export type AppCategory = (typeof AppCategory)[keyof typeof AppCategory] | (string & {});

export const appCategorySchema: EnumSchema<AppCategory> = s.enumOf<AppCategory>(AppCategory);
