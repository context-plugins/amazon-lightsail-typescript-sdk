import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContactMethod = {
  Lightsail20161128DeleteContactMethod: "Lightsail_20161128.DeleteContactMethod",
} as const;
export type XAmzTargetDeleteContactMethod =
  | (typeof XAmzTargetDeleteContactMethod)[keyof typeof XAmzTargetDeleteContactMethod]
  | (string & {});

export const xAmzTargetDeleteContactMethodSchema: EnumSchema<XAmzTargetDeleteContactMethod> =
  s.enumOf<XAmzTargetDeleteContactMethod>(XAmzTargetDeleteContactMethod);
