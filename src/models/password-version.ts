import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The password version to return. Specifying CURRENT or PREVIOUS returns the current or previous
 * passwords respectively. Specifying PENDING returns the newest version of the password that will
 * rotate to CURRENT. After the PENDING password rotates to CURRENT, the PENDING password is no
 * longer available. Default: CURRENT
 */
export const PasswordVersion = {
  Current: "CURRENT",
  Previous: "PREVIOUS",
  Pending: "PENDING",
} as const;
export type PasswordVersion = (typeof PasswordVersion)[keyof typeof PasswordVersion] | (string & {});

export const passwordVersionSchema: EnumSchema<PasswordVersion> = s.enumOf<PasswordVersion>(PasswordVersion);
