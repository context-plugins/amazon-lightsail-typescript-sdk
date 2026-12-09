import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Returns a list of blueprints that are specific to Lightsail for Research. You must use this
 * parameter to view Lightsail for Research blueprints.
 */
export const AppCategoryGetBlueprintsRequest = {
  LfR: "LfR",
} as const;
export type AppCategoryGetBlueprintsRequest =
  | (typeof AppCategoryGetBlueprintsRequest)[keyof typeof AppCategoryGetBlueprintsRequest]
  | (string & {});

export const appCategoryGetBlueprintsRequestSchema: EnumSchema<AppCategoryGetBlueprintsRequest> =
  s.enumOf<AppCategoryGetBlueprintsRequest>(AppCategoryGetBlueprintsRequest);
