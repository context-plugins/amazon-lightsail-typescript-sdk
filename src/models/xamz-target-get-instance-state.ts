import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceState = {
  Lightsail20161128GetInstanceState: "Lightsail_20161128.GetInstanceState",
} as const;
export type XAmzTargetGetInstanceState =
  | (typeof XAmzTargetGetInstanceState)[keyof typeof XAmzTargetGetInstanceState]
  | (string & {});

export const xAmzTargetGetInstanceStateSchema: EnumSchema<XAmzTargetGetInstanceState> =
  s.enumOf<XAmzTargetGetInstanceState>(XAmzTargetGetInstanceState);
