import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateInstanceMetadataOptions = {
  Lightsail20161128UpdateInstanceMetadataOptions: "Lightsail_20161128.UpdateInstanceMetadataOptions",
} as const;
export type XAmzTargetUpdateInstanceMetadataOptions =
  | (typeof XAmzTargetUpdateInstanceMetadataOptions)[keyof typeof XAmzTargetUpdateInstanceMetadataOptions]
  | (string & {});

export const xAmzTargetUpdateInstanceMetadataOptionsSchema: EnumSchema<XAmzTargetUpdateInstanceMetadataOptions> =
  s.enumOf<XAmzTargetUpdateInstanceMetadataOptions>(XAmzTargetUpdateInstanceMetadataOptions);
