import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessDeniedExceptionError = {
  code?: string;
  docs?: string;
  message?: string;
  tip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessDeniedExceptionErrorSchema: Schema<AccessDeniedExceptionError> =
  s.object<AccessDeniedExceptionError>(
    {
      code: s.optional(s.string()),
      docs: s.optional(s.string()),
      message: s.optional(s.string()),
      tip: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
