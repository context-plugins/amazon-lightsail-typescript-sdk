import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCloudFormationStack = {
  Lightsail20161128CreateCloudFormationStack: "Lightsail_20161128.CreateCloudFormationStack",
} as const;
export type XAmzTargetCreateCloudFormationStack =
  | (typeof XAmzTargetCreateCloudFormationStack)[keyof typeof XAmzTargetCreateCloudFormationStack]
  | (string & {});

export const xAmzTargetCreateCloudFormationStackSchema: EnumSchema<XAmzTargetCreateCloudFormationStack> =
  s.enumOf<XAmzTargetCreateCloudFormationStack>(XAmzTargetCreateCloudFormationStack);
