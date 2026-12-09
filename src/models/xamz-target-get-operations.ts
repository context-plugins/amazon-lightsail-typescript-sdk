import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOperations = {
  Lightsail20161128GetOperations: "Lightsail_20161128.GetOperations",
} as const;
export type XAmzTargetGetOperations =
  | (typeof XAmzTargetGetOperations)[keyof typeof XAmzTargetGetOperations]
  | (string & {});

export const xAmzTargetGetOperationsSchema: EnumSchema<XAmzTargetGetOperations> =
  s.enumOf<XAmzTargetGetOperations>(XAmzTargetGetOperations);
