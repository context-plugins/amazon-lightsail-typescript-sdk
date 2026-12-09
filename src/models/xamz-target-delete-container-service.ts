import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContainerService = {
  Lightsail20161128DeleteContainerService: "Lightsail_20161128.DeleteContainerService",
} as const;
export type XAmzTargetDeleteContainerService =
  | (typeof XAmzTargetDeleteContainerService)[keyof typeof XAmzTargetDeleteContainerService]
  | (string & {});

export const xAmzTargetDeleteContainerServiceSchema: EnumSchema<XAmzTargetDeleteContainerService> =
  s.enumOf<XAmzTargetDeleteContainerService>(XAmzTargetDeleteContainerService);
