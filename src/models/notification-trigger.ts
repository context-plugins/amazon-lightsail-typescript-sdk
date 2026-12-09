import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NotificationTrigger = {
  Ok: "OK",
  Alarm: "ALARM",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type NotificationTrigger =
  | (typeof NotificationTrigger)[keyof typeof NotificationTrigger]
  | (string & {});

export const notificationTriggerSchema: EnumSchema<NotificationTrigger> =
  s.enumOf<NotificationTrigger>(NotificationTrigger);
