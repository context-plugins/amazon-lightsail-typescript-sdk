import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetIpAddressType = {
  Lightsail20161128SetIpAddressType: "Lightsail_20161128.SetIpAddressType",
} as const;
export type XAmzTargetSetIpAddressType =
  | (typeof XAmzTargetSetIpAddressType)[keyof typeof XAmzTargetSetIpAddressType]
  | (string & {});

export const xAmzTargetSetIpAddressTypeSchema: EnumSchema<XAmzTargetSetIpAddressType> =
  s.enumOf<XAmzTargetSetIpAddressType>(XAmzTargetSetIpAddressType);
