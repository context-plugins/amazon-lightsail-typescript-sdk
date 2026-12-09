import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The add-on type to disable. */
export const AddOnTypeDisableAddOnRequest = {
  AutoSnapshot: "AutoSnapshot",
  StopInstanceOnIdle: "StopInstanceOnIdle",
} as const;
export type AddOnTypeDisableAddOnRequest =
  | (typeof AddOnTypeDisableAddOnRequest)[keyof typeof AddOnTypeDisableAddOnRequest]
  | (string & {});

export const addOnTypeDisableAddOnRequestSchema: EnumSchema<AddOnTypeDisableAddOnRequest> =
  s.enumOf<AddOnTypeDisableAddOnRequest>(AddOnTypeDisableAddOnRequest);
