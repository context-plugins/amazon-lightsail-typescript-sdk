import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartInstance = {
  Lightsail20161128StartInstance: "Lightsail_20161128.StartInstance",
} as const;
export type XAmzTargetStartInstance =
  | (typeof XAmzTargetStartInstance)[keyof typeof XAmzTargetStartInstance]
  | (string & {});

export const xAmzTargetStartInstanceSchema: EnumSchema<XAmzTargetStartInstance> =
  s.enumOf<XAmzTargetStartInstance>(XAmzTargetStartInstance);
