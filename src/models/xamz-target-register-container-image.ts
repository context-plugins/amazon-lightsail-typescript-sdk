import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterContainerImage = {
  Lightsail20161128RegisterContainerImage: "Lightsail_20161128.RegisterContainerImage",
} as const;
export type XAmzTargetRegisterContainerImage =
  | (typeof XAmzTargetRegisterContainerImage)[keyof typeof XAmzTargetRegisterContainerImage]
  | (string & {});

export const xAmzTargetRegisterContainerImageSchema: EnumSchema<XAmzTargetRegisterContainerImage> =
  s.enumOf<XAmzTargetRegisterContainerImage>(XAmzTargetRegisterContainerImage);
