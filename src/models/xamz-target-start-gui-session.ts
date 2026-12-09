import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartGuiSession = {
  Lightsail20161128StartGuiSession: "Lightsail_20161128.StartGUISession",
} as const;
export type XAmzTargetStartGuiSession =
  | (typeof XAmzTargetStartGuiSession)[keyof typeof XAmzTargetStartGuiSession]
  | (string & {});

export const xAmzTargetStartGuiSessionSchema: EnumSchema<XAmzTargetStartGuiSession> =
  s.enumOf<XAmzTargetStartGuiSession>(XAmzTargetStartGuiSession);
