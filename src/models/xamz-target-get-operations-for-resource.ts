import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOperationsForResource = {
  Lightsail20161128GetOperationsForResource: "Lightsail_20161128.GetOperationsForResource",
} as const;
export type XAmzTargetGetOperationsForResource =
  | (typeof XAmzTargetGetOperationsForResource)[keyof typeof XAmzTargetGetOperationsForResource]
  | (string & {});

export const xAmzTargetGetOperationsForResourceSchema: EnumSchema<XAmzTargetGetOperationsForResource> =
  s.enumOf<XAmzTargetGetOperationsForResource>(XAmzTargetGetOperationsForResource);
