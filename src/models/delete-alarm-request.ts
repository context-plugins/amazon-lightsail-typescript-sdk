import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAlarmRequest = {
  /** The name of the alarm to delete. */
  alarmName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAlarmRequestSchema: Schema<DeleteAlarmRequest> = s.object<DeleteAlarmRequest>(
  {
    alarmName: s.string(),
  },
  { additionalProperties: s.json() },
);
