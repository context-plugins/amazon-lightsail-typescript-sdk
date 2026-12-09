import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopInstance = {
  Lightsail20161128StopInstance: "Lightsail_20161128.StopInstance",
} as const;
export type XAmzTargetStopInstance =
  | (typeof XAmzTargetStopInstance)[keyof typeof XAmzTargetStopInstance]
  | (string & {});

export const xAmzTargetStopInstanceSchema: EnumSchema<XAmzTargetStopInstance> =
  s.enumOf<XAmzTargetStopInstance>(XAmzTargetStopInstance);
