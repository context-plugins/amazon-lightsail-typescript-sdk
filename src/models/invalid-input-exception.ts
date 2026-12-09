import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidInputException = {
  code?: string;
  docs?: string;
  message?: string;
  tip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidInputExceptionSchema: Schema<InvalidInputException> = s.object<InvalidInputException>(
  {
    code: s.optional(s.string()),
    docs: s.optional(s.string()),
    message: s.optional(s.string()),
    tip: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
