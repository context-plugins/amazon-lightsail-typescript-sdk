import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContactMethods = {
  Lightsail20161128GetContactMethods: "Lightsail_20161128.GetContactMethods",
} as const;
export type XAmzTargetGetContactMethods =
  | (typeof XAmzTargetGetContactMethods)[keyof typeof XAmzTargetGetContactMethods]
  | (string & {});

export const xAmzTargetGetContactMethodsSchema: EnumSchema<XAmzTargetGetContactMethods> =
  s.enumOf<XAmzTargetGetContactMethods>(XAmzTargetGetContactMethods);
