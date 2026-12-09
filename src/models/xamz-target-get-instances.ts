import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstances = {
  Lightsail20161128GetInstances: "Lightsail_20161128.GetInstances",
} as const;
export type XAmzTargetGetInstances =
  | (typeof XAmzTargetGetInstances)[keyof typeof XAmzTargetGetInstances]
  | (string & {});

export const xAmzTargetGetInstancesSchema: EnumSchema<XAmzTargetGetInstances> =
  s.enumOf<XAmzTargetGetInstances>(XAmzTargetGetInstances);
