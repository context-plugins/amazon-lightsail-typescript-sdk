import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logEventSchema, type LogEvent } from "./log-event.js";

export type GetRelationalDatabaseLogEventsResult = {
  /** An object describing the result of your get relational database log events request. */
  resourceLogEvents?: LogEvent[];
  /**
   * A token used for advancing to the previous page of results from your get relational database
   * log events request.
   */
  nextBackwardToken?: string;
  /**
   * A token used for advancing to the next page of results from your get relational database log
   * events request.
   */
  nextForwardToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseLogEventsResultSchema: Schema<GetRelationalDatabaseLogEventsResult> =
  s.object<GetRelationalDatabaseLogEventsResult>(
    {
      resourceLogEvents: s.optional(s.array(s.lazy(() => logEventSchema))),
      nextBackwardToken: s.optional(s.string()),
      nextForwardToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
