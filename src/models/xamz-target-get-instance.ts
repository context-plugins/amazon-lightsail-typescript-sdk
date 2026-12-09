import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstance = {
  Lightsail20161128GetInstance: "Lightsail_20161128.GetInstance",
} as const;
export type XAmzTargetGetInstance =
  | (typeof XAmzTargetGetInstance)[keyof typeof XAmzTargetGetInstance]
  | (string & {});

export const xAmzTargetGetInstanceSchema: EnumSchema<XAmzTargetGetInstance> =
  s.enumOf<XAmzTargetGetInstance>(XAmzTargetGetInstance);
