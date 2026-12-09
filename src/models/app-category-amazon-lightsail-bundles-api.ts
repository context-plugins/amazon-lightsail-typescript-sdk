import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Returns a list of bundles that are specific to Lightsail for Research. You must use this
 * parameter to view Lightsail for Research bundles.
 */
export const AppCategoryAmazonLightsailBundlesApi = {
  LfR: "LfR",
} as const;
export type AppCategoryAmazonLightsailBundlesApi =
  | (typeof AppCategoryAmazonLightsailBundlesApi)[keyof typeof AppCategoryAmazonLightsailBundlesApi]
  | (string & {});

export const appCategoryAmazonLightsailBundlesApiSchema: EnumSchema<AppCategoryAmazonLightsailBundlesApi> =
  s.enumOf<AppCategoryAmazonLightsailBundlesApi>(AppCategoryAmazonLightsailBundlesApi);
