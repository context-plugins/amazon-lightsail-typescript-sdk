import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartGuiSessionRequest = {
  /** The resource name. */
  resourceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startGuiSessionRequestSchema: Schema<StartGuiSessionRequest> = s.object<StartGuiSessionRequest>(
  {
    resourceName: s.string(),
  },
  { additionalProperties: s.json() },
);
