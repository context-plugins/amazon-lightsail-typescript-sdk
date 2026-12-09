import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDownloadDefaultKeyPair = {
  Lightsail20161128DownloadDefaultKeyPair: "Lightsail_20161128.DownloadDefaultKeyPair",
} as const;
export type XAmzTargetDownloadDefaultKeyPair =
  | (typeof XAmzTargetDownloadDefaultKeyPair)[keyof typeof XAmzTargetDownloadDefaultKeyPair]
  | (string & {});

export const xAmzTargetDownloadDefaultKeyPairSchema: EnumSchema<XAmzTargetDownloadDefaultKeyPair> =
  s.enumOf<XAmzTargetDownloadDefaultKeyPair>(XAmzTargetDownloadDefaultKeyPair);
