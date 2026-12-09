import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProfile = {
  Lightsail20161128GetProfile: "Lightsail_20161128.GetProfile",
} as const;
export type XAmzTargetGetProfile =
  | (typeof XAmzTargetGetProfile)[keyof typeof XAmzTargetGetProfile]
  | (string & {});

export const xAmzTargetGetProfileSchema: EnumSchema<XAmzTargetGetProfile> =
  s.enumOf<XAmzTargetGetProfile>(XAmzTargetGetProfile);
