import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetActiveNames = {
  Lightsail20161128GetActiveNames: "Lightsail_20161128.GetActiveNames",
} as const;
export type XAmzTargetGetActiveNames =
  | (typeof XAmzTargetGetActiveNames)[keyof typeof XAmzTargetGetActiveNames]
  | (string & {});

export const xAmzTargetGetActiveNamesSchema: EnumSchema<XAmzTargetGetActiveNames> =
  s.enumOf<XAmzTargetGetActiveNames>(XAmzTargetGetActiveNames);
