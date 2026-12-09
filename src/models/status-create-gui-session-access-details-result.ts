import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the operation. */
export const StatusCreateGuiSessionAccessDetailsResult = {
  StartExpired: "startExpired",
  NotStarted: "notStarted",
  Started: "started",
  Starting: "starting",
  Stopped: "stopped",
  Stopping: "stopping",
  SettingUpInstance: "settingUpInstance",
  FailedInstanceCreation: "failedInstanceCreation",
  FailedStartingGuiSession: "failedStartingGUISession",
  FailedStoppingGuiSession: "failedStoppingGUISession",
} as const;
export type StatusCreateGuiSessionAccessDetailsResult =
  | (typeof StatusCreateGuiSessionAccessDetailsResult)[keyof typeof StatusCreateGuiSessionAccessDetailsResult]
  | (string & {});

export const statusCreateGuiSessionAccessDetailsResultSchema: EnumSchema<StatusCreateGuiSessionAccessDetailsResult> =
  s.enumOf<StatusCreateGuiSessionAccessDetailsResult>(StatusCreateGuiSessionAccessDetailsResult);
