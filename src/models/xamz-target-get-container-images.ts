import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerImages = {
  Lightsail20161128GetContainerImages: "Lightsail_20161128.GetContainerImages",
} as const;
export type XAmzTargetGetContainerImages =
  | (typeof XAmzTargetGetContainerImages)[keyof typeof XAmzTargetGetContainerImages]
  | (string & {});

export const xAmzTargetGetContainerImagesSchema: EnumSchema<XAmzTargetGetContainerImages> =
  s.enumOf<XAmzTargetGetContainerImages>(XAmzTargetGetContainerImages);
