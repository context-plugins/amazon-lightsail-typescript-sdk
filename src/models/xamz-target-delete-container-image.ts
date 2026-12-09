import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContainerImage = {
  Lightsail20161128DeleteContainerImage: "Lightsail_20161128.DeleteContainerImage",
} as const;
export type XAmzTargetDeleteContainerImage =
  | (typeof XAmzTargetDeleteContainerImage)[keyof typeof XAmzTargetDeleteContainerImage]
  | (string & {});

export const xAmzTargetDeleteContainerImageSchema: EnumSchema<XAmzTargetDeleteContainerImage> =
  s.enumOf<XAmzTargetDeleteContainerImage>(XAmzTargetDeleteContainerImage);
