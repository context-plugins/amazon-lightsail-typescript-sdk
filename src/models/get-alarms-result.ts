import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmSchema, type Alarm } from "./alarm.js";

export type GetAlarmsResult = {
  /** An array of objects that describe the alarms. */
  alarms?: Alarm[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetAlarms request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAlarmsResultSchema: Schema<GetAlarmsResult> = s.object<GetAlarmsResult>(
  {
    alarms: s.optional(s.array(s.lazy(() => alarmSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
