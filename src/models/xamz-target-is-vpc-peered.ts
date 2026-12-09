import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetIsVpcPeered = {
  Lightsail20161128IsVpcPeered: "Lightsail_20161128.IsVpcPeered",
} as const;
export type XAmzTargetIsVpcPeered =
  | (typeof XAmzTargetIsVpcPeered)[keyof typeof XAmzTargetIsVpcPeered]
  | (string & {});

export const xAmzTargetIsVpcPeeredSchema: EnumSchema<XAmzTargetIsVpcPeered> =
  s.enumOf<XAmzTargetIsVpcPeered>(XAmzTargetIsVpcPeered);
