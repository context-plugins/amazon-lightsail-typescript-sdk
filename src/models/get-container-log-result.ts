import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceLogEventSchema,
  type ContainerServiceLogEvent,
} from "./container-service-log-event.js";

export type GetContainerLogResult = {
  /** An array of objects that describe the log events of a container. */
  logEvents?: ContainerServiceLogEvent[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetContainerLog request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerLogResultSchema: Schema<GetContainerLogResult> = s.object<GetContainerLogResult>(
  {
    logEvents: s.optional(s.array(s.lazy(() => containerServiceLogEventSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
