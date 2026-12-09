import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code for the automated DNS record creation. Following are the possible values:
 * SUCCEEDED - The validation records were successfully added to the domain. STARTED - The automatic
 * DNS record creation has started. FAILED - The validation records failed to be added to the
 * domain.
 */
export const Code = {
  Succeeded: "SUCCEEDED",
  Started: "STARTED",
  Failed: "FAILED",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
