import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetKeyPairs = {
  Lightsail20161128GetKeyPairs: "Lightsail_20161128.GetKeyPairs",
} as const;
export type XAmzTargetGetKeyPairs =
  | (typeof XAmzTargetGetKeyPairs)[keyof typeof XAmzTargetGetKeyPairs]
  | (string & {});

export const xAmzTargetGetKeyPairsSchema: EnumSchema<XAmzTargetGetKeyPairs> =
  s.enumOf<XAmzTargetGetKeyPairs>(XAmzTargetGetKeyPairs);
