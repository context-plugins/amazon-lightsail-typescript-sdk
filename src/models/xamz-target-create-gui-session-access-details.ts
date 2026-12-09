import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGuiSessionAccessDetails = {
  Lightsail20161128CreateGuiSessionAccessDetails: "Lightsail_20161128.CreateGUISessionAccessDetails",
} as const;
export type XAmzTargetCreateGuiSessionAccessDetails =
  | (typeof XAmzTargetCreateGuiSessionAccessDetails)[keyof typeof XAmzTargetCreateGuiSessionAccessDetails]
  | (string & {});

export const xAmzTargetCreateGuiSessionAccessDetailsSchema: EnumSchema<XAmzTargetCreateGuiSessionAccessDetails> =
  s.enumOf<XAmzTargetCreateGuiSessionAccessDetails>(XAmzTargetCreateGuiSessionAccessDetails);
