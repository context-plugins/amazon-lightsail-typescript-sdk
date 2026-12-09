import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportKeyPair = {
  Lightsail20161128ImportKeyPair: "Lightsail_20161128.ImportKeyPair",
} as const;
export type XAmzTargetImportKeyPair =
  | (typeof XAmzTargetImportKeyPair)[keyof typeof XAmzTargetImportKeyPair]
  | (string & {});

export const xAmzTargetImportKeyPairSchema: EnumSchema<XAmzTargetImportKeyPair> =
  s.enumOf<XAmzTargetImportKeyPair>(XAmzTargetImportKeyPair);
