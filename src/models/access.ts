import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The access setting. The following access settings are available: allow - Allows access to the
 * bucket and its objects. deny - Denies access to the bucket and its objects. Use this setting to
 * remove access for a resource previously set to allow.
 */
export const Access = {
  Allow: "allow",
  Deny: "deny",
} as const;
export type Access = (typeof Access)[keyof typeof Access] | (string & {});

export const accessSchema: EnumSchema<Access> = s.enumOf<Access>(Access);
