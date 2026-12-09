import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The access direction (inbound or outbound). Lightsail currently supports only inbound access
 * direction.
 */
export const AccessDirection = {
  Inbound: "inbound",
  Outbound: "outbound",
} as const;
export type AccessDirection = (typeof AccessDirection)[keyof typeof AccessDirection] | (string & {});

export const accessDirectionSchema: EnumSchema<AccessDirection> = s.enumOf<AccessDirection>(AccessDirection);
