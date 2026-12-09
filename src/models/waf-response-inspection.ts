import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WafResponseInspection = {
  /**
   * The HTTP status codes that indicate a successful attempt (for example, 200). Constraints: Must
   * contain from 1 to 10 status codes. Each status code must be from 0 to 999. Can't contain a
   * status code that is also in failureCodes.
   */
  successCodes?: number[];
  /**
   * The HTTP status codes that indicate a failed attempt (for example, 401). Constraints: Must
   * contain from 1 to 10 status codes. Each status code must be from 0 to 999. Can't contain a
   * status code that is also in successCodes.
   */
  failureCodes?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafResponseInspectionSchema: Schema<WafResponseInspection> = s.object<WafResponseInspection>(
  {
    successCodes: s.optional(s.array(s.int())),
    failureCodes: s.optional(s.array(s.int())),
  },
  { additionalProperties: s.json() },
);
