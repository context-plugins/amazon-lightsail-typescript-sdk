import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerServiceLogEvent = {
  /** The timestamp when the container service log event was created. */
  createdAt?: Date;
  /** The message of the container service log event. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceLogEventSchema: Schema<ContainerServiceLogEvent> =
  s.object<ContainerServiceLogEvent>(
    {
      createdAt: s.optional(s.dateTime()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
