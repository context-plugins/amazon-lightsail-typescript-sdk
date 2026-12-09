import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of automatically mounting a storage disk to a virtual computer. This parameter only
 * applies to Lightsail for Research resources.
 */
export const AutoMountStatus = {
  Failed: "Failed",
  Pending: "Pending",
  Mounted: "Mounted",
  NotMounted: "NotMounted",
} as const;
export type AutoMountStatus = (typeof AutoMountStatus)[keyof typeof AutoMountStatus] | (string & {});

export const autoMountStatusSchema: EnumSchema<AutoMountStatus> = s.enumOf<AutoMountStatus>(AutoMountStatus);
