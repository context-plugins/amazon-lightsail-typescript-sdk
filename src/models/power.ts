import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The power specification of the container service. The power specifies the amount of RAM, the
 * number of vCPUs, and the base price of the container service.
 */
export const Power = {
  Nano: "nano",
  Micro: "micro",
  Small: "small",
  Medium: "medium",
  Large: "large",
  Xlarge: "xlarge",
} as const;
export type Power = (typeof Power)[keyof typeof Power] | (string & {});

export const powerSchema: EnumSchema<Power> = s.enumOf<Power>(Power);
