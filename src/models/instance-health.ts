import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the overall instance health. Valid values are below. */
export const InstanceHealth = {
  Initial: "initial",
  Healthy: "healthy",
  Unhealthy: "unhealthy",
  Unused: "unused",
  Draining: "draining",
  Unavailable: "unavailable",
} as const;
export type InstanceHealth = (typeof InstanceHealth)[keyof typeof InstanceHealth] | (string & {});

export const instanceHealthSchema: EnumSchema<InstanceHealth> = s.enumOf<InstanceHealth>(InstanceHealth);
