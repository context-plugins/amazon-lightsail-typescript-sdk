import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailBlockstorageApi = {
  Lightsail20161128AttachDisk: "Lightsail_20161128.AttachDisk",
} as const;
export type XAmzTargetAmazonLightsailBlockstorageApi =
  | (typeof XAmzTargetAmazonLightsailBlockstorageApi)[keyof typeof XAmzTargetAmazonLightsailBlockstorageApi]
  | (string & {});

export const xAmzTargetAmazonLightsailBlockstorageApiSchema: EnumSchema<XAmzTargetAmazonLightsailBlockstorageApi> =
  s.enumOf<XAmzTargetAmazonLightsailBlockstorageApi>(XAmzTargetAmazonLightsailBlockstorageApi);
