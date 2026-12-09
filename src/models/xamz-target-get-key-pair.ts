import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetKeyPair = {
  Lightsail20161128GetKeyPair: "Lightsail_20161128.GetKeyPair",
} as const;
export type XAmzTargetGetKeyPair =
  | (typeof XAmzTargetGetKeyPair)[keyof typeof XAmzTargetGetKeyPair]
  | (string & {});

export const xAmzTargetGetKeyPairSchema: EnumSchema<XAmzTargetGetKeyPair> =
  s.enumOf<XAmzTargetGetKeyPair>(XAmzTargetGetKeyPair);
