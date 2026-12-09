import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstancePortStates = {
  Lightsail20161128GetInstancePortStates: "Lightsail_20161128.GetInstancePortStates",
} as const;
export type XAmzTargetGetInstancePortStates =
  | (typeof XAmzTargetGetInstancePortStates)[keyof typeof XAmzTargetGetInstancePortStates]
  | (string & {});

export const xAmzTargetGetInstancePortStatesSchema: EnumSchema<XAmzTargetGetInstancePortStates> =
  s.enumOf<XAmzTargetGetInstancePortStates>(XAmzTargetGetInstancePortStates);
