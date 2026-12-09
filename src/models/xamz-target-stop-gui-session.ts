import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopGuiSession = {
  Lightsail20161128StopGuiSession: "Lightsail_20161128.StopGUISession",
} as const;
export type XAmzTargetStopGuiSession =
  | (typeof XAmzTargetStopGuiSession)[keyof typeof XAmzTargetStopGuiSession]
  | (string & {});

export const xAmzTargetStopGuiSessionSchema: EnumSchema<XAmzTargetStopGuiSession> =
  s.enumOf<XAmzTargetStopGuiSession>(XAmzTargetStopGuiSession);
