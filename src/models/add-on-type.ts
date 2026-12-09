import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The add-on type. */
export const AddOnType = {
  AutoSnapshot: "AutoSnapshot",
  StopInstanceOnIdle: "StopInstanceOnIdle",
} as const;
export type AddOnType = (typeof AddOnType)[keyof typeof AddOnType] | (string & {});

export const addOnTypeSchema: EnumSchema<AddOnType> = s.enumOf<AddOnType>(AddOnType);
