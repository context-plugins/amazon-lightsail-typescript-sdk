import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerApiMetadata = {
  Lightsail20161128GetContainerApiMetadata: "Lightsail_20161128.GetContainerAPIMetadata",
} as const;
export type XAmzTargetGetContainerApiMetadata =
  | (typeof XAmzTargetGetContainerApiMetadata)[keyof typeof XAmzTargetGetContainerApiMetadata]
  | (string & {});

export const xAmzTargetGetContainerApiMetadataSchema: EnumSchema<XAmzTargetGetContainerApiMetadata> =
  s.enumOf<XAmzTargetGetContainerApiMetadata>(XAmzTargetGetContainerApiMetadata);
