import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopInstanceOnIdleRequest = {
  /** The value to compare with the duration. */
  threshold?: string;
  /**
   * The amount of idle time in minutes after which your virtual computer will automatically stop.
   */
  duration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopInstanceOnIdleRequestSchema: Schema<StopInstanceOnIdleRequest> =
  s.object<StopInstanceOnIdleRequest>(
    {
      threshold: s.optional(s.string()),
      duration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
