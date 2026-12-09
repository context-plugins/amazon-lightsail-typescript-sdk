import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteKeyPair = {
  Lightsail20161128DeleteKeyPair: "Lightsail_20161128.DeleteKeyPair",
} as const;
export type XAmzTargetDeleteKeyPair =
  | (typeof XAmzTargetDeleteKeyPair)[keyof typeof XAmzTargetDeleteKeyPair]
  | (string & {});

export const xAmzTargetDeleteKeyPairSchema: EnumSchema<XAmzTargetDeleteKeyPair> =
  s.enumOf<XAmzTargetDeleteKeyPair>(XAmzTargetDeleteKeyPair);
