import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRebootInstance = {
  Lightsail20161128RebootInstance: "Lightsail_20161128.RebootInstance",
} as const;
export type XAmzTargetRebootInstance =
  | (typeof XAmzTargetRebootInstance)[keyof typeof XAmzTargetRebootInstance]
  | (string & {});

export const xAmzTargetRebootInstanceSchema: EnumSchema<XAmzTargetRebootInstance> =
  s.enumOf<XAmzTargetRebootInstance>(XAmzTargetRebootInstance);
