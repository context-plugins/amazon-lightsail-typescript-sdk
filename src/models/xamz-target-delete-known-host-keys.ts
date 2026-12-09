import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteKnownHostKeys = {
  Lightsail20161128DeleteKnownHostKeys: "Lightsail_20161128.DeleteKnownHostKeys",
} as const;
export type XAmzTargetDeleteKnownHostKeys =
  | (typeof XAmzTargetDeleteKnownHostKeys)[keyof typeof XAmzTargetDeleteKnownHostKeys]
  | (string & {});

export const xAmzTargetDeleteKnownHostKeysSchema: EnumSchema<XAmzTargetDeleteKnownHostKeys> =
  s.enumOf<XAmzTargetDeleteKnownHostKeys>(XAmzTargetDeleteKnownHostKeys);
