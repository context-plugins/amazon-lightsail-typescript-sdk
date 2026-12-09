import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceAccessDetails = {
  Lightsail20161128GetInstanceAccessDetails: "Lightsail_20161128.GetInstanceAccessDetails",
} as const;
export type XAmzTargetGetInstanceAccessDetails =
  | (typeof XAmzTargetGetInstanceAccessDetails)[keyof typeof XAmzTargetGetInstanceAccessDetails]
  | (string & {});

export const xAmzTargetGetInstanceAccessDetailsSchema: EnumSchema<XAmzTargetGetInstanceAccessDetails> =
  s.enumOf<XAmzTargetGetInstanceAccessDetails>(XAmzTargetGetInstanceAccessDetails);
