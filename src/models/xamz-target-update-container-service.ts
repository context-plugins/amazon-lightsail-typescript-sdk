import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContainerService = {
  Lightsail20161128UpdateContainerService: "Lightsail_20161128.UpdateContainerService",
} as const;
export type XAmzTargetUpdateContainerService =
  | (typeof XAmzTargetUpdateContainerService)[keyof typeof XAmzTargetUpdateContainerService]
  | (string & {});

export const xAmzTargetUpdateContainerServiceSchema: EnumSchema<XAmzTargetUpdateContainerService> =
  s.enumOf<XAmzTargetUpdateContainerService>(XAmzTargetUpdateContainerService);
