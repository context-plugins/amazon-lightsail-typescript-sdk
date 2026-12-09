import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateInstances = {
  Lightsail20161128CreateInstances: "Lightsail_20161128.CreateInstances",
} as const;
export type XAmzTargetCreateInstances =
  | (typeof XAmzTargetCreateInstances)[keyof typeof XAmzTargetCreateInstances]
  | (string & {});

export const xAmzTargetCreateInstancesSchema: EnumSchema<XAmzTargetCreateInstances> =
  s.enumOf<XAmzTargetCreateInstances>(XAmzTargetCreateInstances);
