import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOperation = {
  Lightsail20161128GetOperation: "Lightsail_20161128.GetOperation",
} as const;
export type XAmzTargetGetOperation =
  | (typeof XAmzTargetGetOperation)[keyof typeof XAmzTargetGetOperation]
  | (string & {});

export const xAmzTargetGetOperationSchema: EnumSchema<XAmzTargetGetOperation> =
  s.enumOf<XAmzTargetGetOperation>(XAmzTargetGetOperation);
