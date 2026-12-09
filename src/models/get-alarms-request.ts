import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAlarmsRequest = {
  /** The name of the alarm. Specify an alarm name to return information about a specific alarm. */
  alarmName?: string;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetAlarms request. If your results are paginated, the response will return a
   * next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /**
   * The name of the Lightsail resource being monitored by the alarm. Specify a monitored resource
   * name to return information about all alarms for a specific resource.
   */
  monitoredResourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAlarmsRequestSchema: Schema<GetAlarmsRequest> = s.object<GetAlarmsRequest>(
  {
    alarmName: s.optional(s.string()),
    pageToken: s.optional(s.string()),
    monitoredResourceName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
